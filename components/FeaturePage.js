import { HatGlasses, GraduationCap, UsersRound } from "lucide-react";

const Feature16 = () => {
  return (
    <section className="py-32">
      <div className="container text-center sm:text-left mx-auto w-[90%] sm:w-[100%]">
        <p className="mb-4 text-sm text-muted-foreground lg:text-base">
          OUR EDGE
        </p>
        <h2 className="text-3xl font-medium lg:text-4xl">Why Incoggo is different?</h2>
        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          <div className="rounded-lg bg-accent p-5">
            <span className="mb-8 flex size-12 items-center justify-center rounded-full bg-background">
              <HatGlasses className="size-6" />
            </span>
            <h3 className="mb-2 text-xl font-medium">Anonymous Freedom</h3>
            <p className="leading-7 text-muted-foreground">
              Say what&apos;s on your mind without filters or judgment. Stay real, stay safe—your identity stays hidden. 
            </p>
          </div>
          <div className="rounded-lg bg-accent p-5">
            <span className="mb-8 flex size-12 items-center justify-center rounded-full bg-background">
              <GraduationCap className="size-6" />
            </span>
            <h3 className="mb-2 text-xl font-medium">Campus-Only</h3>
            <p className="leading-7 text-muted-foreground">
             Exclusively for your university community. Connect, share, and chat with people who actually get your vibe.
            </p>
          </div>
          <div className="rounded-lg bg-accent p-5">
            <span className="mb-8 flex size-12 items-center justify-center rounded-full bg-background">
              <UsersRound className="size-6" />
            </span>
            <h3 className="mb-2 text-xl font-medium">Auto Class Groups</h3>
            <p className="leading-7 text-muted-foreground">
              Get instantly added to your batch/degree group. No hassle, no invites—just start chatting with your people from day one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Feature16 };
