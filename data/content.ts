type ListeningPlatform = {
  label: "Apple" | "Spotify" | "YouTube";
  href: string;
};

type PodcastEntry = {
  image: string;
  show: string;
  episode: string;
  date: string;
  dateTime: string;
  platforms: ListeningPlatform[];
};

export const podcastItems: PodcastEntry[] = [
  {
    image: "/podcasts/1.jpg",
    show: "Cults to Consciousness",
    episode: "I Was the 13th Wife of Sam Bateman (Here's My WHOLE Story)",
    date: "May 4, 2026",
    dateTime: "2026-05-04",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/i-was-the-13th-wife-of-sam-bateman-heres-my-whole-story/id1635013492?i=1000766163299",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=IXHdXX5JThY" },
    ],
  },
  {
    image: "/podcasts/2.jpg",
    show: "Trust Me: Cults, Extreme Belief, and Manipulation",
    episode:
      "Nomzia Bistline, Part 1 - The False Prophet: Growing Up FLDS & Marrying Sam Bateman",
    date: "May 6, 2026",
    dateTime: "2026-05-06",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/nomzia-bistline-part-1-the-false-prophet-growing-up/id1534370789?i=1000766397275",
      },
      {
        label: "Spotify",
        href: "https://open.spotify.com/episode/2p4UrLAhMUncpvT3Ax4FOC",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=LKH6mE0yiQM" },
    ],
  },
  {
    image: "/podcasts/3.jpg",
    show: "Trust Me: Cults, Extreme Belief, and Manipulation",
    episode:
      "Nomzia Bistline, Part 2 - Raided by the FBI, Life in Prison, and Breaking Free From Sam Bateman",
    date: "May 13, 2026",
    dateTime: "2026-05-13",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/nomzia-bistline-part-2-raided-by-the-fbi-life-in/id1534370789?i=1000767537496",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=6ZMRfGYLbug" },
    ],
  },
  {
    image: "/podcasts/4.jpg",
    show: "Growing Up In Polygamy",
    episode:
      "Raised Under Warren Jeffs... Then Chosen by Samuel Bateman | Nomz Interview Pt. 1",
    date: "May 20, 2026",
    dateTime: "2026-05-20",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/raised-under-warren-jeffs-then-chosen-by-samuel-bateman/id1710302900?i=1000768791229",
      },
      {
        label: "Spotify",
        href: "https://open.spotify.com/episode/6wbgVAn7agepKOBw9dGtVh",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=aSs09cx680g" },
    ],
  },
  {
    image: "/podcasts/5.jpg",
    show: "Growing Up In Polygamy",
    episode: "Given to Samuel Bateman | Nomz Reveals What Happened Next | Pt. 2",
    date: "May 23, 2026",
    dateTime: "2026-05-23",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/given-to-samuel-bateman-nomz-reveals-what-happened-next-pt-2/id1710302900?i=1000769251608",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=Bk9fkbLhvCk" },
    ],
  },
  {
    image: "/podcasts/6.jpg",
    show: "The Danette May Show",
    episode:
      "Trust Me: The False Prophet With Nomz Bistline: Surviving Coercive Control, Prison, And Reclaiming Her Power",
    date: "July 14, 2026",
    dateTime: "2026-07-14",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/trust-me-the-false-prophet-with-nomz-bistline/id1652131585?i=1000776752941",
      },
      {
        label: "Spotify",
        href: "https://open.spotify.com/episode/6hhQhkFoErzWyprEaFkAT3",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=xKFXo9caw0o" },
    ],
  },
  {
    image: "/podcasts/7.jpg",
    show: "Cults to Consciousness",
    episode: "When Two Best Friends Become SISTER WIVES to a FALSE PROPHET",
    date: "August 24, 2026",
    dateTime: "2026-08-24",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/when-two-best-friends-become-sister-wives-to-a-false-prophet/id1635013492?i=1000785548857",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=Nd4mSIB6VsA" },
    ],
  },
  {
    image: "/podcasts/8.jpg",
    show: "Cults to Consciousness",
    episode: "JUST SENTENCED: Ex-Wives to Polygamist Cult Leader Reveal What Happened in Court",
    date: "August 28, 2026",
    dateTime: "2026-08-28",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/just-sentenced-ex-wives-to-polygamist-cult-leader-reveal/id1635013492?i=1000786515617",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=0DKkpKPoz6Q" },
    ],
  },
  {
    image: "/podcasts/14.jpg",
    show: "Hidden True Crime",
    episode:
      "She Escaped Samuel Bateman's Cult—Then Came a Message From Warren Jeffs | Nomz Tells All",
    date: "September 4, 2026",
    dateTime: "2026-09-04",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/she-escaped-samuel-batemans-cult-then-came-a/id1521619380?i=1000787935396",
      },
      {
        label: "Spotify",
        href: "https://open.spotify.com/episode/7HgsskaYHNlzmYTixOXbJn",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=ha63dng1xeE" },
    ],
  },
  {
    image: "/podcasts/9.jpg",
    show: "Legally Goff",
    episode: "Inside Samuel Bateman's Cult - Nomz Tells Her Full Story",
    date: "September 8, 2026",
    dateTime: "2026-09-08",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/inside-samuel-batemans-cult-nomz-tells-her-full-story/id1850846180?i=1000788547646",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=yafIR1weuNQ" },
    ],
  },
  {
    image: "/podcasts/13.jpg",
    show: "Beyond Mommy Dearest Podcast",
    episode: "Breaking the Control: Nomz Bistline on FLDS, The False Prophet & Reclaiming Her Life",
    date: "September 25, 2026",
    dateTime: "2026-09-25",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/breaking-the-control-nomz-bistline-on-flds-the/id1872180526?i=1000791625667",
      },
      {
        label: "Spotify",
        href: "https://open.spotify.com/episode/3uWt7iLj3W27tSCxv3jUrn",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=NJlCGb8gG6s" },
    ],
  },
  {
    image: "/podcasts/11.jpg",
    show: "Cults to Consciousness",
    episode:
      "Warren Jeffs' Son & Sam Bateman's 13th (Ex) Wife Reveal Their Unexpected Love Story",
    date: "October 11, 2026",
    dateTime: "2026-10-11",
    platforms: [
      { label: "YouTube", href: "https://www.youtube.com/watch?v=uBdyLAkOZyg" },
    ],
  },
  {
    image: "/podcasts/15.jpg",
    show: "Get Obsessed : With Living Your Best Life",
    episode: "Born Into the FLDS: Nomz Bistline on Sam Bateman, Prison, and Finding Her Freedom",
    date: "November 10, 2026",
    dateTime: "2026-11-10",
    platforms: [
      {
        label: "Apple",
        href: "https://podcasts.apple.com/us/podcast/born-into-the-flds-nomz-bistline-on-sam-bateman/id1559480972?i=1000800974212",
      },
    ],
  },
];

type PressEntry = {
  image: string;
  publication: string;
  headline: string;
  date: string;
  dateTime: string;
  href: string;
};

export const pressItems: PressEntry[] = [
  {
    image: "/press/1.jpg",
    publication: "People",
    headline:
      "Ex-FLDS Woman Realized Her 'Life Was a Lie' After Being Exposed to the Outside World in Jail",
    date: "April 9, 2026",
    dateTime: "2026-04-09",
    href: "https://people.com/ex-flds-woman-realized-life-was-a-lie-after-being-exposed-outside-world-jail-11946966",
  },
  {
    image: "/press/2.jpg",
    publication: "Rolling Stone",
    headline: "She Survived the FLDS Cult. Now, She's Healing Through Music",
    date: "May 3, 2026",
    dateTime: "2026-05-03",
    href: "https://www.rollingstone.com/culture/culture-features/false-prophet-flds-cult-nomz-bistline-1235556870/",
  },
  {
    image: "/press/3.jpg",
    publication: "Entertainment Weekly",
    headline:
      "Where is Naomi Bistline now? The False Prophet wife on the 'necessary betrayal' that helped her escape Samuel Bateman",
    date: "April 15, 2026",
    dateTime: "2026-04-15",
    href: "https://ew.com/trust-me-the-false-prophet-wife-naomi-bistline-on-breaking-free-from-samuel-bateman-11950650",
  },
  {
    image: "/press/4.jpg",
    publication: "The Salt Lake Tribune",
    headline: "Inside Samuel Bateman's polygamous sect: Nomz Bistline on abuse, jail and starting over",
    date: "April 21, 2026",
    dateTime: "2026-04-21",
    href: "https://www.sltrib.com/news/2026/04/21/inside-samuel-batemans-polygamous/",
  },
  {
    image: "/press/5.jpg",
    publication: "TODAY.com",
    headline:
      "'Trust Me' Star Naomi Bistline and Warren Jeffs' Son Wendell Escaped a Polygamist Cult ... and Found Each Other",
    date: "April 23, 2026",
    dateTime: "2026-04-23",
    href: "https://www.today.com/life/relationships/naomi-bistline-boyfriend-wendell-jeffson-interview-trust-me-flds-rcna341429",
  },
  {
    image: "/press/6.jpg",
    publication: "Bustle",
    headline: "Nomz Bistline Survived A Cult. Now, She's Making A Pop Album",
    date: "April 30, 2026",
    dateTime: "2026-04-30",
    href: "https://www.bustle.com/entertainment/naomi-bistline-false-prophet-wendell-jeffson-flds-survivor",
  },
];

type FutureSupport = {
  image: string;
  platform: string;
  identifier: string;
  href: string;
};

export const futureItems: FutureSupport[] = [
  {
    image: "/future/cashapp.jpg",
    platform: "Cash App",
    identifier: "$NomziBistline",
    href: "https://cash.app/$NomziBistline",
  },
  {
    image: "/future/venmo.jpg",
    platform: "Venmo",
    identifier: "@nomzia_b",
    href: "https://venmo.com/u/nomzia_b",
  },
  {
    image: "/future/paypal.jpg",
    platform: "PayPal",
    identifier: "paypal.me/Nomzia",
    href: "https://www.paypal.me/Nomzia",
  },
];
