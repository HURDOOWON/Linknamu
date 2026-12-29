import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 py-12 sm:py-20">
      <ProfileHeader
        name={profile.name}
        bio={profile.bio}
        image={profile.image}
      />
      <LinkList links={profile.links} />
    </main>
  );
}
