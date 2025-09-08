"use client"
import { User, Channel as StreamChannel } from 'stream-chat';
import { useCreateChatClient, Chat, Channel, ChannelHeader, MessageInput, ChannelList, MessageList, Thread, Window, ChannelSearch, InfiniteScroll} from 'stream-chat-react';
import { useState , useEffect } from 'react';
import 'stream-chat-react/dist/css/v2/index.css';
import { useSession } from 'next-auth/react';
import {StreamChat} from 'stream-chat';
import "@/app/layout.css"
import AddChannelButton from '@/components/AddChannelButton';
import { useChannelsStore } from "@/store/channels"
import { Button } from '@/components/ui/button';
import AddChannelForm from '@/components/AddChannelForm';
import {Menu, X} from 'lucide-react';
// your Stream app information

export default function Page() {
    const [showAddChannelForm, setShowAddChannelForm] = useState(false);
    const { createChannel } = useChannelsStore();
    const [isOpen, setIsOpen] = useState(false);
    const { data: session, status } = useSession();

    const apiKey = process.env.NEXT_PUBLIC_STREAM_KEY;
    const userId = session?.user?.id || session?.user?._id;
    const userName = session?.user?.name || 'Anonymous';
    const userToken = session?.user?.streamChatToken;
    const [channel, setChannel] = useState(null);
    const [client, setClient] = useState(null);
    const [channels, setChannels] = useState([]); // Track all user channels

    // Manual client management with proper error handling
    useEffect(() => {
      console.log("Connection attempt - Status:", status, "API Key:", !!apiKey, "User Token:", !!userToken, "User ID:", !!userId);
      
      if (status !== "authenticated" || !apiKey || !userToken || !userId) {
        if (status === "loading") return; // Do nothing while loading
        console.log("Missing Stream Chat connection parameters:", { apiKey: !!apiKey, userToken: !!userToken, userId: !!userId, status });
        return;
      }

      // Check if client is already connected to the same user
      if (client && client.user?.id === userId && client.wsConnection?.isConnected) {
        console.log("Client already connected and active for user:", userId);
        return;
      }

      console.log("Creating new StreamChat client for user:", userId);
      const newClient = StreamChat.getInstance(apiKey);
      
      // Disconnect any existing connection first
      if (client) {
        console.log("Disconnecting existing client");
        client.disconnectUser().catch(console.error);
        setClient(null);
        setChannel(null);
      }

      console.log("Connecting to StreamChat...");
      newClient.connectUser(
        { 
          id: userId, 
          name: userName,
          role: 'admin' // Ensure admin role on client side too
        },
        userToken,
      ).then(() => {
        console.log("StreamChat client connected successfully for user:", userId);
        setClient(newClient);
        
        // Load existing channels first, then create default if none exist
        setTimeout(async () => {
          try {
            console.log("Querying for existing channels...");
            
            // Query for channels the user is a member of
            const channelsResponse = await newClient.queryChannels({
              members: { $in: [userId] }
            }, { last_message_at: -1 }, { limit: 20 });
            
            console.log("Found existing channels:", channelsResponse.length);
            console.log("Channel details:", channelsResponse.map(ch => ({ 
              id: ch.id, 
              type: ch.type, 
              name: ch.data?.name,
              members: ch.state.members 
            })));
            
            // Store all channels
            setChannels(channelsResponse);
            
            if (channelsResponse.length > 0) {
              // User has existing channels, set the first one as active
              const existingChannel = channelsResponse[0];
              console.log("Setting existing channel as active:", existingChannel.id);
              setChannel(existingChannel);
            } else {
              // No existing channels, create a default one
              console.log("No existing channels found, creating default channel");
              const channel = newClient.channel('team', "general-chat", {
                image: 'https://getstream.io/random_png/?name=react',
                name: 'General Chat',
                members: [userId],
              });

              await channel.watch();
              console.log("Default channel created and watched successfully");
              setChannel(channel);
              setChannels([channel]); // Add the new channel to the list
            }
          } catch (error) {
            console.error("Error loading/creating channels:", error);
            
            // Fallback: try to create a simple channel
            try {
              const fallbackChannel = newClient.channel('messaging', "fallback-" + userId, {
                name: 'Chat Room',
                members: [userId],
              });
              
              await fallbackChannel.watch();
              console.log("Fallback channel created successfully");
              setChannel(fallbackChannel);
            } catch (fallbackError) {
              console.error("Fallback channel creation failed:", fallbackError);
            }
          }
        }, 100);
        
      }).catch(error => {
        console.error("StreamChat client connection error for user:", userId, error);
      });

      return () => {
        console.log("Cleanup: disconnecting client");
        if (newClient && newClient.user) {
          newClient.disconnectUser().catch(console.error);
        }
      };
    }, [apiKey, userToken, userId, userName, status]);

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
      return <div>Loading session...</div>;
    }

    if (status === "unauthenticated") {
      return <div>Please sign in to access chat.</div>;
    }

    if (!userId || !userToken || !apiKey) {
      return <div>Loading chat configuration...</div>;
    }

    if (!client || !channel) return <div>Loading chat...</div>;
  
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
  
    return <Chat client={client} theme='str-chat__theme-custom' >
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
          <div className="p-3 border-t border-gray-200 bg-gray-50 sticky bottom-0">
            <Button 
              onClick={() => setShowAddChannelForm(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              >
              + Add Channel
            </Button>
          </div>
              </div>
        </div>

        


        <Channel >
            <Button className="block md:hidden absolute top-4 right-4 z-80" onClick={() => setIsOpen(!isOpen)}> {isOpen ? <X size={28} /> : <Menu size={28} />} </Button>

          <Window>
            <ChannelHeader />
            <MessageList 
              messageLimit={50} // Number of messages to load initially
              threadListMessageLimit={20} // Messages in thread view
            />
            <MessageInput />
          </Window>
          <Thread />
        </Channel>
         </div>
 
      </Chat>;
      }
