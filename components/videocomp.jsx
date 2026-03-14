import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play } from "lucide-react"
import { School , Compass, Lock, HatGlasses } from "lucide-react"

export default function VideoComp() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-6 py-12">
       

        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              {/* <Badge variant="secondary" className="bg-gray-800 text-white border-gray-700">
                {"⭐ Air University Exclusive"}
              </Badge> */}
            </div>
            <h2 className="text-5xl font-bold mb-6">
              Learn How to Use
              <br />
              <span className="">INCOGGO</span>
            </h2>
            <p className="text-xl mb-8 max-w-2xl">
              Master anonymous chatting and campus connections with our comprehensive platform guide
            </p>
          </div>

          <Card className="">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center">
                  <span className="text-sm"><Play /></span>
                </div>
                <span>Platform Tutorial</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="spacea-y-6">
              <div className="aspect-video rounded-xl relative overflow-hidden">
                <video
  className="w-full h-full rounded-xl"
  controls
>
  <source
    src="https://incoggovideos.s3.eu-north-1.amazonaws.com/videos/Incoggo.mp4"
    type="video/mp4"
  />
  Your browser does not support the video tag.
</video>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-medium">What You'll Learn:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Anonymous Chatting",
                      description: "Start secure conversations without revealing identity",
                      icon: <HatGlasses />
                    },
                    {
                      title: "Campus Account Integration",
                      description: "Connect with your university credentials",
                      icon: <School />
                    },
                    {
                      title: "Privacy Features",
                      description: "Understand all security and privacy controls",
                      icon: <Lock />
                    },
                    {
                      title: "Platform Navigation",
                      description: "Master all features and interface elements",
                      icon: <Compass />
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center mt-0.5">
                        <span className="text-xs">{item.icon}</span>
                      </div>
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
