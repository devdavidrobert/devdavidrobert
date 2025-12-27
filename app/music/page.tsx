import Music from "@/components/music";
import type { Metadata } from "next";
import Script from "next/script";

// JSON-LD structured data for music albums
const musicAlbumsJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    "name": "Peace of God",
    "description": "Songs inspired by biblical promises and God's peace",
    "genre": "Christian Worship",
    "artist": {
      "@type": "Person",
      "name": "David Robert",
      "url": "https://www.devdavidrobert.com",
      "jobTitle": ["Pianist", "Bassist", "Music Producer"],
      "knowsAbout": ["Piano", "Bass Guitar", "Logic Pro", "MainStage", "Music Production", "Christian Music"]
    },
    "publisher": {
      "@type": "Person",
      "name": "David Robert"
    },
    "url": "https://www.devdavidrobert.com/music#peace-of-god",
    "image": "https://www.devdavidrobert.com/Peace%20of%20God/cover.jpg",
    "datePublished": "2024",
    "numTracks": "10",
    "track": [
      {
        "@type": "MusicRecording",
        "name": "Peace of God",
        "duration": "PT3M30S",
        "inAlbum": "Peace of God",
        "description": "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Peace of God",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Philippians 4:6-7"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Plans for Hope",
        "duration": "PT4M15S",
        "inAlbum": "Peace of God",
        "description": "'For I know the plans I have for you,' declares the Lord, 'plans to prosper you and not to harm you, plans to give you hope and a future.'",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Plans for Hope",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Jeremiah 29:11"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Strength in Fear",
        "duration": "PT3M45S",
        "inAlbum": "Peace of God",
        "description": "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Strength in Fear",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Isaiah 41:10"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Shepherd's Path",
        "duration": "PT4M00S",
        "inAlbum": "Peace of God",
        "description": "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul. He guides me along the right paths for his name's sake. Even though I walk through the darkest valley, I will fear no evil, for you are with me.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Shepherd's Path",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Psalm 23:1-4"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Trust the Way",
        "duration": "PT3M55S",
        "inAlbum": "Peace of God",
        "description": "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Trust the Way",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Proverbs 3:5-6"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Love Endures",
        "duration": "PT4M20S",
        "inAlbum": "Peace of God",
        "description": "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Love Endures",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "1 Corinthians 13:4-7"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "All Things Good",
        "duration": "PT3M40S",
        "inAlbum": "Peace of God",
        "description": "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "All Things Good",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Romans 8:28"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Through Him",
        "duration": "PT4M10S",
        "inAlbum": "Peace of God",
        "description": "For in him all things were created: things in heaven and on earth, visible and invisible, whether thrones or powers or rulers or authorities; all things have been created through him and for him.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Through Him",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Colossians 1:16"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Strong and Courageous",
        "duration": "PT3M50S",
        "inAlbum": "Peace of God",
        "description": "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Strong and Courageous",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Joshua 1:9"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Eternal Love",
        "duration": "PT4M05S",
        "inAlbum": "Peace of God",
        "description": "Give thanks to the Lord, for he is good. His love endures forever.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "Peace of God"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Eternal Love",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Psalm 136:1"
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    "name": "From Shadows to Light",
    "description": "Stories of struggle, redemption, and triumph grounded in Scripture",
    "genre": "Christian Worship",
    "artist": {
      "@type": "Person",
      "name": "David Robert",
      "url": "https://www.devdavidrobert.com",
      "jobTitle": ["Pianist", "Bassist", "Music Producer"],
      "knowsAbout": ["Piano", "Bass Guitar", "Logic Pro", "MainStage", "Music Production", "Christian Music"]
    },
    "publisher": {
      "@type": "Person",
      "name": "David Robert"
    },
    "url": "https://www.devdavidrobert.com/music#from-shadows-to-light",
    "image": "https://www.devdavidrobert.com/From%20Shadows%20to%20Light/cover.jpg",
    "datePublished": "2024",
    "numTracks": "10",
    "track": [
      {
        "@type": "MusicRecording",
        "name": "Valley of Tears",
        "duration": "PT4M25S",
        "inAlbum": "From Shadows to Light",
        "description": "A young mother overwhelmed by loss and isolation wanders through a metaphorical 'valley' of despair. She cries out to God in her darkest night and emerges with renewed strength as dawn breaks.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Valley of Tears",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Psalm 23:4, Psalm 30:5"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Chains Broken Free",
        "duration": "PT3M55S",
        "inAlbum": "From Shadows to Light",
        "description": "A prisoner's journal following a man trapped in cycles of addiction. Through Scripture and prayer, he experiences liberation and helps others break their own chains.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Chains Broken Free",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Galatians 5:1, Isaiah 61:1"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Whispers in the Storm",
        "duration": "PT4M40S",
        "inAlbum": "From Shadows to Light",
        "description": "A sailor's log during a fierce sea storm. Amid crashing waves, he hears God's quiet voice guiding him to safe harbor, finding peace that surpasses understanding.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Whispers in the Storm",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "1 Kings 19:11-12, Philippians 4:6-7"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Rise from the Ashes",
        "duration": "PT4M10S",
        "inAlbum": "From Shadows to Light",
        "description": "A business owner whose dreams crumble in failure and betrayal. From the 'ashes' of ruin, she rebuilds by surrendering to God's plan, emerging stronger like a phoenix.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Rise from the Ashes",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Isaiah 61:3, Romans 8:28"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Eternal Anchor",
        "duration": "PT4M35S",
        "inAlbum": "From Shadows to Light",
        "description": "A lighthouse keeper's chronicle through economic hardship and personal crisis. Despite waves crashing around him, his faith remains an immovable anchor.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Eternal Anchor",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Hebrews 6:19, Psalm 62:6"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Wilderness Road",
        "duration": "PT3M50S",
        "inAlbum": "From Shadows to Light",
        "description": "A hiker's journal documenting a perilous desert journey. Lost and desperate, he encounters divine provision and guidance through the wilderness.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Wilderness Road",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Exodus 13:18, Isaiah 43:19"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "The Prodigal's Return",
        "duration": "PT4M45S",
        "inAlbum": "From Shadows to Light",
        "description": "The story of a wayward soul who leaves home seeking fulfillment, only to find emptiness and return to the loving arms of their Heavenly Father.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "The Prodigal's Return",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Luke 15:11-32, Jeremiah 31:3"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Overcomer's Crown",
        "duration": "PT4M20S",
        "inAlbum": "From Shadows to Light",
        "description": "Celebrating the victory that comes through perseverance in faith, reminding us that our struggles produce strength and eternal reward.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Overcomer's Crown",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "James 1:12, 2 Timothy 4:7-8"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Oil of Gladness",
        "duration": "PT4M05S",
        "inAlbum": "From Shadows to Light",
        "description": "Finding joy and healing through God's comfort, replacing mourning with gladness and despair with hope.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Oil of Gladness",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Isaiah 61:3, Psalm 45:7"
        }
      },
      {
        "@type": "MusicRecording",
        "name": "Light in the Prison",
        "duration": "PT3M45S",
        "inAlbum": "From Shadows to Light",
        "description": "A prisoner discovers hope in the darkest circumstances. Through prayer and Scripture, light penetrates the deepest darkness, bringing freedom and purpose.",
        "genre": "Christian Worship",
        "inAlbumRelease": {
          "@type": "MusicRelease",
          "name": "From Shadows to Light"
        },
        "recordingOf": {
          "@type": "MusicComposition",
          "name": "Light in the Prison",
          "composer": {
            "@type": "Person",
            "name": "David Robert"
          },
          "iswcCode": "Psalm 139:11-12, Isaiah 42:7"
        }
      }
    ]
  }
];

export const metadata: Metadata = {
  title: "Christian Music | Worship Songs & Biblical Albums",
  description: "Discover David Robert's Christian music ministry featuring two powerful albums: 'Peace of God' (songs inspired by biblical promises) and 'From Shadows to Light' (stories of struggle, redemption, and triumph grounded in Scripture). Each track includes biblical references, personal narratives, and original compositions crafted with Logic Pro and MainStage.",
  keywords: [
    "David Robert Music",
    "Christian Music Kenya",
    "Worship Music Nairobi",
    "Gospel Music Artist",
    "Peace of God Album",
    "From Shadows to Light Album",
    "Christian Worship Songs",
    "Biblical Music",
    "Faith Based Music",
    "Christian Albums Kenya",
    "Worship Music Ministry",
    "Piano Worship Music",
    "Christian Songwriter Kenya",
    "Praise and Worship Songs",
    "Pianist Kenya",
    "Bassist Nairobi",
    "Music Producer Kenya",
    "Logic Pro Christian Music",
    "MainStage Worship Music",
    "Christian Music Production",
    "Bass Player Kenya",
    "Worship Music Producer",
    "Logic Pro Producer",
    "MainStage Artist",
    "Biblical Inspiration Music",
    "Scripture Based Songs",
    "Christian Music Stories",
    "Worship Song Narratives",
    "Faith Journey Music",
    "Redemption Stories Music",
    "Christian Music Ministry Kenya",
    "Biblical Truth Music",
    "Faith Based Albums",
    "Christian Artist Nairobi",
    "Worship Music Kenya",
    "Christian Songwriter Nairobi",
    "Biblical Music Production",
    "Scripture Inspired Songs",
    "Christian Music Testimonials",
    "Faith Stories Music",
  ],
  alternates: {
    canonical: "https://www.devdavidrobert.com/music",
  },
  openGraph: {
    title: "Christian Music | Worship Songs & Biblical Albums | David Robert",
    description: "Discover David Robert's Christian music ministry featuring two powerful albums: 'Peace of God' (biblical promises) and 'From Shadows to Light' (redemption stories). Each track includes Scripture references, personal narratives, and original compositions crafted with Logic Pro and MainStage.",
    url: "https://www.devdavidrobert.com/music",
    type: "website",
    images: [
      {
        url: "https://www.devdavidrobert.com/Peace%20of%20God/cover.jpg",
        width: 1000,
        height: 1000,
        alt: "Peace of God - Christian Music Album by David Robert featuring biblical promises",
      },
      {
        url: "https://www.devdavidrobert.com/From%20Shadows%20to%20Light/cover.jpg",
        width: 1000,
        height: 1000,
        alt: "From Shadows to Light - Christian Music Album by David Robert with redemption stories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Music | Worship Songs & Biblical Albums | David Robert",
    description: "Christian music ministry featuring 'Peace of God' (biblical promises) and 'From Shadows to Light' (redemption stories) with Scripture references, personal narratives, and professional Logic Pro productions.",
    images: ["https://www.devdavidrobert.com/Peace%20of%20God/cover.jpg"],
  },
  category: "music",
};

export default function MusicPage() {
  return (
    <>
      {/* JSON-LD structured data for music albums */}
      {musicAlbumsJsonLd.map((album, index) => (
        <Script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(album),
          }}
        />
      ))}
      <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
        <Music />
      </main>
    </>
  );
}
