import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function YoutubeTutorial({
  videoId,
  title = "App Tutorial",
  description = "Learn how to use our app with this step-by-step tutorial",
  className = "",
}) {
  if (!videoId) {
    return (
      <Card className={`w-full max-w-4xl mx-auto ${className}`}>
        <CardContent className="p-6">
          <div
            className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">No video ID provided</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`w-full max-w-4xl mx-auto ${className}`}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-video">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full rounded-lg" />
        </div>
      </CardContent>
    </Card>
  );
}
