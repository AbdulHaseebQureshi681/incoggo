import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Logo } from "./navbar-04/logo"
import { HatGlasses , School, Shield, Computer, Lock} from "lucide-react"
import { Brain } from "lucide-react"

export default function AboutIncoggo() {
  const features = [
    {
      title: "Post & Chat Anonymously",
      description: "Share your thoughts, questions, or confessions freely—your identity always stays hidden.",
      icon: <HatGlasses />
    },
    {
      title: "Campus Exclusive",
      description: "Only verified Air University students can join, ensuring authentic campus connections.",
        icon: <School />
    },
    {
      title: "Secure Conversations",
      description: "End-to-end encrypted messaging keeps your conversations completely private.",
      icon: <Lock />
    },
    {
      title: "Smart Moderation",
      description: "Our system ensures a safe, fun, and respectful space for everyone.",
      icon: <Brain />
    },
    {
      title: "Safe Space",
      description: "Express yourself freely in a judgment-free environment with moderated content.",
      icon: <Shield />
    },
    {
      title: "Easy to Use",
      description: "Simple, intuitive interface designed specifically for student needs.",
      icon: <Computer />
    },
  ]

  return (
    <section className="py-16 overflow-x-hidden">
      <div className="container mx-auto px-6 max-w-full">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6 scale-200">
              <Logo  />
            </div>

            

            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Anonymous Social Media
              <br />
              <span className="text-muted-foreground">For Campus Life</span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              INCOGGO is the premier anonymous social platform designed exclusively for Air University students.
              Connect, share, and engage with your campus community while maintaining complete privacy and anonymity.
            </p>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We believe every student deserves a safe space to express themselves authentically. INCOGGO creates a
                judgment-free environment where Air University students can share thoughts, seek advice, make
                connections, and build community without the pressure of social identity.
              </p>
            </CardContent>
          </Card>

          <div className="mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">Why Choose INCOGGO?</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {features.map((feature, index) => (
                <Card key={index} className="h-full min-w-0">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center">
                        <span className="text-xs">
                            {feature.icon}
                        </span>
                      </div>
                      <span>{feature.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6 w-full">
                <div className="text-center min-w-0">
                  <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-white dark:text-black">1</span>
                  </div>
                  <h4 className="font-semibold mb-2">Verify Your Campus Account</h4>
                  <p className="text-gray-400 text-sm">
                    Sign up with your Air University credentials to join the exclusive community.
                  </p>
                </div>
                <div className="text-center min-w-0">
                  <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-white dark:text-black">2</span>
                  </div>
                  <h4 className="font-semibold mb-2">Create Your Anonymous Profile</h4>
                  <p className="text-gray-400 text-sm">
                    Set up your anonymous identity and start exploring the platform safely.
                  </p>
                </div>
                <div className="text-center min-w-0">
                  <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-white dark:text-black">3</span>
                  </div>
                  <h4 className="font-semibold mb-2">Post, Connect & Chat</h4>
                  <p className="text-gray-400 text-sm">
                    Start conversations, share experiences, and build meaningful campus connections.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

      <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Privacy & Safety First</CardTitle>
              <p className="text-muted-foreground mt-2">Your identity stays protected while you connect authentically with your campus community. Built with student privacy and safety as our top priorities.</p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8 w-full">
                <div className="min-w-0">
                  <h4 className="font-semibold mb-3 text-foreground">Your Privacy Matters</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="mt-1">•</span>
                      <span>No personal information is ever shared or displayed</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="mt-1">•</span>
                      <span>All conversations are encrypted and secure</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="mt-1">•</span>
                      <span>You control your level of anonymity</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-muted/50 rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Zero Data Collection:</strong> We don't store names, photos, or any identifying information. Your posts can't be traced back to you - ever.
                    </p>
                  </div>
                </div>
                <div className="min-w-0">
                  <h4 className="text-foreground font-semibold mb-3">Safe Community</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="text-foreground mt-1">•</span>
                      <span>24/7 content moderation and community guidelines</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-foreground mt-1">•</span>
                      <span>Community feedback and user filtering options</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-foreground mt-1">•</span>
                      <span>Campus-verified users only for authentic connections</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-primary">Verified Students Only:</strong> Campus email verification ensures every user is a real student from your university - no outsiders, no fake accounts.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>End-to-end encrypted</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>No personal data stored</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>24/7 moderation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>Campus-verified users</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
