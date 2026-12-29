export type LinkItem = {
  /** 클릭 수 집계 키이자 /go/[id] 경로. 한 번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// TODO: 예시 데이터입니다. 본인의 정보로 바꿔 주세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "세계최강 볼러",
  image: "/profile.svg",
  links: [
    { id: "instagram", title: "인스타그램", url: "https://www.instagram.com/" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/" },
    { id: "github", title: "GitHub", url: "https://github.com/" },
  ],
};
