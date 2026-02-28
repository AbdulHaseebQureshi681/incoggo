"use client"
import { User, Channel as StreamChannel } from 'stream-chat';
import { useCreateChatClient, Chat, Channel, ChannelHeader, MessageInput, ChannelList, MessageList, Thread, Window, ChannelSearch, InfiniteScroll} from 'stream-chat-react';
import { EmojiPicker } from 'stream-chat-react/emojis';
import { useState , useEffect, useRef } from 'react';
import 'stream-chat-react/dist/css/v2/index.css';
import { useSession } from 'next-auth/react';
import {StreamChat} from 'stream-chat';
import { useTheme } from 'next-themes';
import "@/app/layout.css"
import AddChannelButton from '@/components/AddChannelButton';
import { useChannelsStore } from "@/store/channels"
import { Button } from '@/components/ui/button';
import AddChannelForm from '@/components/AddChannelForm';
import {Menu, X} from 'lucide-react';
import NavbarChat from '@/components/NavbarChat';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useRouter } from 'next/navigation';
import data from '@emoji-mart/data';
import { init, SearchIndex } from 'emoji-mart';
// your Stream app information

init({ data });

export default function Page() {
    const [showAddChannelForm, setShowAddChannelForm] = useState(false);
    const { createChannel } = useChannelsStore();
    const [isOpen, setIsOpen] = useState(false);
    const { data: session, status } = useSession();
    const { theme } = useTheme();
    const router = useRouter();

    const apiKey = process.env.NEXT_PUBLIC_STREAM_KEY;
    const userId = session?.user?.id || session?.user?._id;
    const userToken = session?.user?.streamChatToken;
    const [channel, setChannel] = useState(null);
    const [client, setClient] = useState(null);
    const [channels, setChannels] = useState([]); // Track all user channels
    const [resolvedUserName, setResolvedUserName] = useState(null);
    
    // Use a ref to track connection state to prevent multiple connections
    const connectionRef = useRef({ isConnecting: false, connectedUserId: null });

    // Set real viewport height for mobile browsers (accounts for address bar/status bar)
    useEffect(() => {
      function setVh() {
        document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
      }
      setVh();
      window.addEventListener('resize', setVh);
      // Also listen for orientation change and visual viewport resize on mobile
      window.visualViewport?.addEventListener('resize', setVh);
      return () => {
        window.removeEventListener('resize', setVh);
        window.visualViewport?.removeEventListener('resize', setVh);
      };
    }, []);

    // Handle signout: disconnect Stream client and redirect
    useEffect(() => {
      if (status === "unauthenticated") {
        if (client) {
          client.disconnectUser().catch(console.error);
          setClient(null);
          setChannel(null);
          setChannels([]);
          connectionRef.current = { isConnecting: false, connectedUserId: null };
        }
        router.push('/login');
      }
    }, [status]);

    // Manual client management with proper error handling
    useEffect(() => {
      console.log("Connection attempt - Status:", status, "API Key:", !!apiKey, "User Token:", !!userToken, "User ID:", !!userId);
      
      if (status !== "authenticated" || !apiKey || !userToken || !userId) {
        if (status === "loading") return; // Do nothing while loading
        console.log("Missing Stream Chat connection parameters:", { apiKey: !!apiKey, userToken: !!userToken, userId: !!userId, status });
        return;
      }

      // Prevent multiple connections to the same user
      if (connectionRef.current.isConnecting || connectionRef.current.connectedUserId === userId) {
        console.log("Already connecting or connected to user:", userId);
        return;
      }

      // Check if we already have a connected client for this user
      if (client && client.user?.id === userId) {
        console.log("Client already connected for user:", userId);
        connectionRef.current.connectedUserId = userId;
        return;
      }

      let isMounted = true;
      connectionRef.current.isConnecting = true;
      
      async function setupClient() {
        try {
          console.log("Setting up StreamChat client for user:", userId);

          // Fetch the latest username from the DB via the update-user API
          // This also upserts the Stream Chat user server-side with the correct name
          let latestName = session?.user?.username || session?.user?.name || 'Anonymous';
          try {
            const res = await fetch('/api/chat/update-user', { method: 'POST' });
            if (res.ok) {
              const data = await res.json();
              if (data?.user?.name) {
                latestName = data.user.name;
              }
            }
          } catch (e) {
            console.warn("Failed to fetch latest username, using session value:", e);
          }
          setResolvedUserName(latestName);
          
          // Try to reuse existing client instance if possible
          let streamClient = client;
          
          // Only create new client if we don't have one or it's for a different user
          if (!streamClient || streamClient.user?.id !== userId) {
            console.log("Creating new StreamChat instance");
            streamClient = StreamChat.getInstance(apiKey);
            
            // Disconnect existing client if it's for a different user
            if (client && client.user?.id !== userId) {
              console.log("Disconnecting client for different user");
              await client.disconnectUser().catch(console.error);
            }
          }

          // Only connect if not already connected to this user
          if (!streamClient.user || streamClient.user.id !== userId) {
            console.log("Connecting to StreamChat for user:", userId);
            await streamClient.connectUser(
              { 
                id: userId, 
                name: latestName,
                role: 'admin'
              },
              userToken,
            );
            console.log("StreamChat client connected successfully for user:", userId);
          } else {
            console.log("Client already connected to user:", userId);
          }
          
          // Only proceed if component is still mounted
          if (!isMounted) {
            console.log("Component unmounted during connection");
            connectionRef.current.isConnecting = false;
            return;
          }
          
          setClient(streamClient);
          connectionRef.current.connectedUserId = userId;
          connectionRef.current.isConnecting = false;
          
          // Wait for client to be fully ready
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // Double-check component is still mounted
          if (!isMounted) {
            console.log("Component unmounted after connection setup");
            return;
          }
          
          console.log("Querying for existing channels...");
          
          // Query for channels the user is a member of
          const channelsResponse = await streamClient.queryChannels({
            members: { $in: [userId] }
          }, { last_message_at: -1 }, { limit: 20 });
          
          if (!isMounted) return;
          
          console.log("Found existing channels:", channelsResponse.length);
          console.log("Channel details:", channelsResponse.map(ch => ({ 
            id: ch.id, 
            type: ch.type, 
            name: ch.data?.name
          })));
          
          setChannels(channelsResponse);
          
          if (channelsResponse.length > 0) {
            const existingChannel = channelsResponse[0];
            console.log("Setting existing channel as active:", existingChannel.id);
            setChannel(existingChannel);
          } else {
            console.log("No existing channels found, creating default channel");
            const defaultChannel = streamClient.channel('team', "general-chat", {
              image: 'https://getstream.io/random_png/?name=react',
              name: 'General Chat',
              members: [userId],
            });

            await defaultChannel.watch();
            
            if (!isMounted) return;
            
            console.log("Default channel created successfully");
            setChannel(defaultChannel);
            setChannels([defaultChannel]);
          }
          
        } catch (error) {
          console.error("Error in setupClient:", error);
          connectionRef.current.isConnecting = false;
          
          if (!isMounted) return;
          
          // Simple fallback
          try {
            console.log("Attempting simple fallback...");
            const fallbackClient = StreamChat.getInstance(apiKey);
            
            if (!fallbackClient.user) {
              await fallbackClient.connectUser({ id: userId, name: resolvedUserName || 'Anonymous' }, userToken);
            }
            
            if (!isMounted) return;
            
            setClient(fallbackClient);
            connectionRef.current.connectedUserId = userId;
            
            // Create a simple channel
            const simpleChannel = fallbackClient.channel('messaging', `user-${userId}`, {
              name: 'My Chat',
              members: [userId],
            });
            
            await simpleChannel.watch();
            
            if (!isMounted) return;
            
            console.log("Fallback setup completed");
            setChannel(simpleChannel);
            setChannels([simpleChannel]);
          } catch (fallbackError) {
            console.error("Fallback failed:", fallbackError);
            connectionRef.current.isConnecting = false;
          }
        }
      }

      setupClient();

      return () => {
        console.log("Cleanup: component unmounting");
        isMounted = false;
        // Reset connection state when component unmounts
        if (connectionRef.current.connectedUserId === userId) {
          connectionRef.current.connectedUserId = null;
        }
        connectionRef.current.isConnecting = false;
      };
    }, [apiKey, userToken, userId, status]);

    const onAddChannel = async ()=>{
      const channelData = {
        channelType: 'team',
        channelId: 'new-channel-2id',
        channelName: 'ahhh88',
        members: [userId],
        channelData: {}
      };
      await createChannel(channelData);
    }

    // Close sidebar when clicking outside or pressing Escape
    useEffect(() => {
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
      }
    }, [isOpen]);
  
    if (status === "loading") {
      return <LoadingSpinner text="Loading session..." />;
    }

    if (status === "unauthenticated") {
      return <LoadingSpinner text="Redirecting to login..." />;
    }

    if (!userId || !userToken || !apiKey) {
      return <LoadingSpinner text="Connecting to chat..." />;
    }

    if (!client || !channel) return <LoadingSpinner text="Setting up chat..." />;
  
    const ChannelSort = { last_message_at: -1 };
    const ChannelFilters = {
      members: { $in: [userId] },
      // Remove type filter to show all channel types
    };
    const ChannelOptions = {
      limit: 10,
    };
      
      const customSearchFunction = async (params, event, client) => {
        console.log('Search function called with params:', params);
        console.log('Event:', event);
        
        const { setResults, setSearching, setQuery, query } = params;
        const searchValue = event?.target?.value || query || '';
        
        setSearching(true);
        setQuery(searchValue);
        
        try {
          let searchFilters;
          
          if (searchValue && searchValue.trim().length > 0) {
            // If there's a search query, use autocomplete
            searchFilters = {
              name: { $autocomplete: searchValue.trim() },
              members: { $in: [userId] },
            };
          } else {
            // If no search query, just show all user channels
            searchFilters = {
              members: { $in: [userId] },
            };
          }
          
          const searchOptions = {
            limit: 10,
          };
          
          const results = await client.queryChannels(searchFilters, ChannelSort, searchOptions);
          console.log('Search results:', results);
          setResults(results);
        } catch (error) {
          console.error('Error searching channels:', error);
          setResults([]);
        } finally {
          setSearching(false);
        }
      };
  
    return(

      <div className="chat-page-wrapper">
    <NavbarChat />
    <Chat client={client} theme={theme === 'dark' ? 'str-chat__theme-dark' : 'str-chat__theme-light'} >
      <div className="str-chat__main-layout">
        <AddChannelForm 
          className={`${showAddChannelForm ? 'block' : 'hidden'}`} 
          onSubmit={onAddChannel}
          onClose={() => setShowAddChannelForm(false)}
        />
        
        {/* Mobile backdrop - only visible on mobile when sidebar is open */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black opacity-60 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
        
        <div className={`str-chat__channel-list-wrapper fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 md:z-auto md:w-auto`}>

        <div className="str-chat__channel-list">
          {/* Show user's channels count and active channel info */}

          
          <ChannelList 
            key={`${channels.length}-${channel?.id}`} // Force re-render when channels change
            filters={ChannelFilters} 
            sort={ChannelSort} 
            options={ChannelOptions} 
            Paginator={InfiniteScroll}
            showChannelSearch={true}
            additionalChannelSearchProps={{
              searchFunction: (params, event) => {
                return customSearchFunction(params, event, client);
              },
            }}
            additionalChannelListProps={{
              loadMore: true,
              loadMoreThreshold: 0.8,
            }}
            />
          {/* Add Channel button positioned after the channel list */}
          <div className="p-3 border-t border-gray-9g00  sticky bottom-0">
            <Button 
              onClick={() => setShowAddChannelForm(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              >
              + Add Channel
            </Button>
          </div>
              </div>
        </div>

        


        <Channel EmojiPicker={EmojiPicker} emojiSearchIndex={SearchIndex}>
            <Button className="block md:hidden absolute top-4 right-4 z-80" onClick={() => setIsOpen(!isOpen)}> {isOpen ? <X size={28} /> : <Menu size={28} />} </Button>

          <Window>
            <ChannelHeader />
            <MessageList 
              messageLimit={50} // Number of messages to load initially
              threadListMessageLimit={20} // Messages in thread view
            />
            <MessageInput  />
          </Window>
          <Thread />
        </Channel>
         </div>
 
      </Chat>
              </div>
            )
      }
