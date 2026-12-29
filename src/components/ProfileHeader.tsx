import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = Pick<Profile, "name" | "bio" | "image">;

export function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        className="size-32 rounded-full object-cover sm:size-40"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-foreground/70">{bio}</p>
    </header>
  );
}
