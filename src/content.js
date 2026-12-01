// Editable demonstration details. Set demo to false after confirming the schedule.
export const wedding = {
  first: "Aarav",
  second: "Meera",
  demo: true,
  date: "2027-01-02",
  localTime: "18:30",
  city: "Sehore",
  venue: "Yashraj Marriage Garden",
  address: "Station Road, Subeshnagar, Sehore, Madhya Pradesh 466001",
  mapQuery: "Yashraj Marriage Garden, Luniya Chouraha, Station Road, Subeshnagar, Sehore, Madhya Pradesh, India",
};
export function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value + "T12:00:00Z"));
}
export const story = {
  title: "Our Story",
  introduction:
    "Ask either of us when we knew, and you’ll hear two different answers. Aarav remembers a laugh he could pick out across a crowded room. Meera remembers how he always waited at the gate until she was inside. These are the little things we hope to remember fifty years from now.",
  cards: [
    {
      title: "Under the trees",
      image: "woodland-laughter",
      alt: "A couple sharing a quiet moment among the trees",
      text: "We had dressed up for a photograph, but our favourite moment was just before it, when Meera forgot the pose and made Aarav laugh.",
    },
    {
      title: "The long way home",
      image: "tree-lined-path",
      alt: "A couple walking along a tree-lined path",
      text: "On that tree-lined path we kept finding reasons to turn down one more lane. Neither of us was ready to say goodnight.",
    },
    {
      title: "A garland for you",
      image: "garland-exchange",
      alt: "A bride and groom exchanging garlands amid a shower of petals",
      text: "Of all the wedding traditions, this is the one we picture most often. Two garlands, one familiar smile, and our families close enough to hear us laugh.",
    },
  ],
};
export const festivities = {
  title: "Wedding Festivities",
  introduction:
    "Come early for the lamps, stay late for the dancing. We’ve saved you a place at each of the five gatherings that lead us to the mandap.",
  cards: [
    {
      title: "Mata Pujan",
      date: "2026-12-31",
      time: "8:00 AM",
      image: "aarti-thali",
      alt: "A lit diya, kumkum and offerings on a red aarti thali",
      text: "When the aarti thali begins its first circle, stand beside us. We want to begin these days with Maa’s blessing and the voices of both families together.",
    },
    {
      title: "Haldi",
      date: "2026-12-31",
      time: "10:00 AM",
      image: "haldi-flowers",
      alt: "Family applying turmeric and flowers to a laughing bride",
      text: "The marigolds are strung and the haldi bowls are ready. Our cousins have promised to be gentle. We’re bringing spare kurtas just in case.",
    },
    {
      title: "Mehendi",
      date: "2027-01-01",
      time: "3:00 PM",
      image: "mehendi-bangles",
      alt: "Intricate bridal mehendi and gold jewellery",
      text: "Pull your chair up beside Meera as the henna artist draws the first vine. Somewhere among the fine lines, Aarav’s name will be waiting to be found.",
    },
    {
      title: "Sangeet",
      date: "2027-01-01",
      time: "7:00 PM",
      image: "sangeet-duet",
      alt: "A couple dancing under the lights at their Sangeet",
      text: "Our families have been rehearsing behind closed doors. Once their surprise performances are over, the last song belongs to everyone.",
    },
    {
      title: "Wedding",
      date: wedding.date,
      time: new Intl.DateTimeFormat("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date(wedding.date + "T" + wedding.localTime + ":00+05:30")),
      image: "phera-fire",
      alt: "Bride and groom making an offering together beside the sacred fire",
      text: "As we circle the sacred fire, look for us beneath the flowers. Seeing your faces there will be one of our favourite memories of the day.",
    },
  ],
};
