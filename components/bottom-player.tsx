"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useMusic } from "@/context/music-context";
import { motion, AnimatePresence } from "framer-motion";

// Lyrics data for each song
const lyricsData: Record<string, { title: string; sections: Array<{ type: string; content: string }> }> = {
  "peace-of-god-1": {
    title: "Peace of God",
    sections: [
      {
        type: "Verse 1",
        content: "When the worries come crashing in like waves,\nAnd the weight of the world feels too heavy to bear,\nDon't hold it alone, don't carry the strain,\nLift your eyes to the One who is always there."
      },
      {
        type: "Pre-Chorus",
        content: "In every situation, with thanksgiving so true,\nBring it all to the Father—He's waiting for you."
      },
      {
        type: "Chorus",
        content: "Do not be anxious about anything,\nBut in every situation, by prayer and petition,\nWith thanksgiving, present your requests to God.\nAnd the peace of God, which transcends all understanding,\nWill guard your hearts and your minds in Christ Jesus.\nOh, the peace of God... it will guard your heart."
      },
      {
        type: "Verse 2",
        content: "When the storms of life rage and the night feels so long,\nTrade your fear for His promise, let go and be strong.\nHe hears every whisper, every cry from your soul,\nIn His presence, you'll find that your spirit is whole."
      },
      {
        type: "Pre-Chorus",
        content: "(Same as above)"
      },
      {
        type: "Chorus",
        content: "(Same as above)"
      },
      {
        type: "Bridge",
        content: "That peace beyond words, deeper than the sea,\nA guard for your heart, setting your mind free.\nNo matter the trial, no matter the stress,\nIn Christ Jesus, you'll find your rest."
      },
      {
        type: "Chorus",
        content: "Do not be anxious...\nAnd the peace of God... will guard your hearts and minds...\nIn Christ Jesus."
      },
      {
        type: "Outro",
        content: "The peace of God... transcends all understanding...\nGuards your heart... in Christ Jesus."
      }
    ]
  },
  "peace-of-god-2": {
    title: "Plan for Hope",
    sections: [
      {
        type: "Verse 1",
        content: "When the road feels broken, and the night is long,\nWhen the dreams I carried don't seem to belong,\nI hear a whisper cutting through the pain,\nA voice of promise calling out my name."
      },
      {
        type: "Pre-Chorus",
        content: "You see tomorrow when I only see today,\nEvery tear I'm crying, You're turning into grace."
      },
      {
        type: "Chorus",
        content: "For I know the plans You have for me, declares the Lord,\nPlans to prosper, never to harm, plans of hope restored.\nYou give a future brighter than my past could ever be,\nIn Your hands, my heart believes—there's hope ahead for me.\nOh, there's hope ahead for me."
      },
      {
        type: "Verse 2",
        content: "When the waiting lingers and the questions rise,\nWhen the silence echoes louder than my cries,\nYou are still writing every unseen line,\nTurning every detour into Your design."
      },
      {
        type: "Pre-Chorus",
        content: "You see tomorrow when I only see today,\nEvery tear I'm crying, You're turning into grace."
      },
      {
        type: "Chorus",
        content: "For I know the plans You have for me, declares the Lord,\nPlans to prosper, never to harm, plans of hope restored.\nYou give a future brighter than my past could ever be,\nIn Your hands, my heart believes—there's hope ahead for me.\nOh, there's hope ahead for me."
      },
      {
        type: "Bridge",
        content: "Even in the wilderness, even in the fire,\nYou're shaping something beautiful, lifting me higher.\nNot one moment wasted, not one prayer unseen,\nYou're weaving redemption in everything.\nEverything…"
      },
      {
        type: "Chorus",
        content: "For I know the plans You have for me, declares the Lord,\nPlans to prosper, never to harm, plans of hope restored.\nYou give a future brighter than my past could ever be,\nIn Your hands, my heart believes—there's hope ahead for me.\nYes, there's hope ahead for me!"
      },
      {
        type: "Outro",
        content: "Plans of hope... and a future...\nI trust in You, Lord...\nThere's hope ahead for me."
      }
    ]
  },
  "peace-of-god-3": {
    title: "Strength in Fear",
    sections: [
      {
        type: "Verse 1",
        content: "When the shadows fall and doubts begin to rise,\nWhen my heart is trembling under stormy skies,\nI feel so small, like waves are pulling me under,\nBut Your voice breaks through the thunder."
      },
      {
        type: "Pre-Chorus",
        content: "You draw me close, remind me who You are,\nMy faithful God, never too far."
      },
      {
        type: "Chorus",
        content: "So do not fear, for I am with you,\nDo not be dismayed, I am your God.\nI will strengthen you, I will help you,\nUphold you with my righteous right hand.\nOh, fear not—I'm held in Your hand."
      },
      {
        type: "Verse 2",
        content: "When the battles rage and strength is slipping away,\nWhen the road ahead seems lost in the fray,\nYou reach down low, lift me from the fight,\nYour power flows, turning dark to light."
      },
      {
        type: "Pre-Chorus",
        content: "You draw me close, remind me who You are,\nMy faithful God, never too far."
      },
      {
        type: "Chorus",
        content: "So do not fear, for I am with you,\nDo not be dismayed, I am your God.\nI will strengthen you, I will help you,\nUphold you with my righteous right hand.\nOh, fear not—I'm held in Your hand."
      },
      {
        type: "Bridge",
        content: "No more dismay, no more alone,\nYour righteous hand carries me home.\nIn every trial, in every need,\nYou're the strength that sets me free...\nSets me free!"
      },
      {
        type: "Chorus",
        content: "So do not fear, for I am with you,\nDo not be dismayed, I am your God!\nI will strengthen you, I will help you,\nUphold you with my righteous right hand.\nOh, fear not... I'm held forever...\nIn Your righteous hand."
      },
      {
        type: "Outro",
        content: "Uphold me, Lord... with Your righteous hand...\nI am not afraid."
      }
    ]
  },
  "peace-of-god-4": {
    title: "Shepherd's Path",
    sections: [
      {
        type: "Verse 1",
        content: "The Lord is my shepherd, I shall not want,\nHe makes me lie down in green pastures soft.\nHe leads me beside the still waters so clear,\nRestores my soul when the burdens draw near."
      },
      {
        type: "Chorus",
        content: "Yea, though I walk through the valley of shadow,\nI will fear no evil, for You are with me.\nYour rod and Your staff, they comfort and guide,\nIn Your presence, Lord, I safely abide."
      },
      {
        type: "Verse 2",
        content: "You prepare a table before my foes,\nAnoint my head, my cup overflows.\nGoodness and mercy shall follow me home,\nAll the days of my life, I'll never roam."
      },
      {
        type: "Chorus",
        content: "Yea, though I walk through the valley of shadow,\nI will fear no evil, for You are with me.\nYour rod and Your staff, they comfort and guide,\nIn Your presence, Lord, I safely abide."
      },
      {
        type: "Bridge",
        content: "Even in darkness, Your light breaks through,\nFrom valleys low to mountains anew.\nSurely Your house will be my forever home,\nDwelling with You, I'll never be alone...\nNever alone."
      },
      {
        type: "Chorus",
        content: "Yea, though I walk through the valley of shadow,\nI will fear no evil, for You are with me.\nYour rod and Your staff, they comfort and guide,\nIn Your presence, Lord, I safely abide.\nOh, I safely abide."
      },
      {
        type: "Outro",
        content: "The Lord is my shepherd... I lack nothing...\nForever with You... my shepherd."
      }
    ]
  },
  "peace-of-god-5": {
    title: "Trust the Way",
    sections: [
      {
        type: "Verse 1",
        content: "When the choices crowd and the voices shout,\nMy mind is spinning, full of fear and doubt,\nI try to figure every twist and turn,\nBut my wisdom fails, lessons hard to learn."
      },
      {
        type: "Pre-Chorus",
        content: "Then I hear Your call, soft and clear,\nSurrender now, let go of the fear."
      },
      {
        type: "Chorus",
        content: "Trust in the Lord with all your heart,\nLean not on your own understanding.\nIn all your ways submit to Him,\nAnd He will make your paths straight.\nOh, He will make your paths straight!"
      },
      {
        type: "Verse 2",
        content: "When the road is crooked, hidden from my sight,\nAnd the steps ahead are lost in the night,\nI lay down my plans, give You full control,\nYou light the way and make the broken whole."
      },
      {
        type: "Pre-Chorus",
        content: "Then I hear Your call, soft and clear,\nSurrender now, let go of the fear."
      },
      {
        type: "Chorus",
        content: "Trust in the Lord with all your heart,\nLean not on your own understanding.\nIn all your ways submit to Him,\nAnd He will make your paths straight.\nOh, He will make your paths straight!"
      },
      {
        type: "Bridge",
        content: "No more leaning on what I think I know,\nAll my ways to You, Lord, I let go.\nStraight ahead, through valleys and the heights,\nYour perfect guidance leads me into light...\nInto Your light!"
      },
      {
        type: "Chorus",
        content: "Trust in the Lord with all your heart,\nLean not on your own understanding!\nIn all your ways submit to Him,\nAnd He will make your paths straight.\nYes, He will make... your paths straight."
      },
      {
        type: "Outro",
        content: "Trust in You, Lord... with all my heart...\nMake my paths straight..."
      }
    ]
  },
  "peace-of-god-6": {
    title: "Love Endures",
    sections: [
      {
        type: "Verse 1",
        content: "In a world that's hurried, chasing its own way,\nWe choose something different, starting today.\nPatient through the waiting, kind in every word,\nNo room for envy, letting grace be heard."
      },
      {
        type: "Pre-Chorus",
        content: "Not boasting or proud, not seeking my own,\nForgiving the hurts, letting mercy be shown."
      },
      {
        type: "Chorus",
        content: "Love is patient, love is kind,\nIt does not envy, does not boast, it's not proud.\nLove honors others, not easily angered,\nKeeps no record of wrongs.\nIt rejoices in truth, always protects,\nAlways trusts, always hopes, always perseveres—\nLove endures, love never fails."
      },
      {
        type: "Verse 2",
        content: "When the storms come crashing, testing what we feel,\nWe stand in the promise, knowing love is real.\nProtecting the broken, trusting through the night,\nHoping when it's hardest, holding to the light."
      },
      {
        type: "Pre-Chorus",
        content: "Not boasting or proud, not seeking my own,\nForgiving the hurts, letting mercy be shown."
      },
      {
        type: "Chorus",
        content: "Love is patient, love is kind,\nIt does not envy, does not boast, it's not proud.\nLove honors others, not easily angered,\nKeeps no record of wrongs.\nIt rejoices in truth, always protects,\nAlways trusts, always hopes, always perseveres—\nLove endures, love never fails."
      },
      {
        type: "Bridge",
        content: "Through every season, every joy and pain,\nThis love remains, breaking every chain.\nIt bears all things, believes all things,\nEndures all things—love never ends...\nNever ends!"
      },
      {
        type: "Chorus",
        content: "Love is patient, love is kind,\nIt does not envy, does not boast, it's not proud.\nLove honors others, not easily angered,\nKeeps no record of wrongs.\nIt rejoices in truth, always protects,\nAlways trusts, always hopes, always perseveres—\nLove endures... love never fails."
      },
      {
        type: "Outro",
        content: "Love never fails...\nLove endures forever."
      }
    ]
  },
  "peace-of-god-7": {
    title: "All Things Good",
    sections: [
      {
        type: "Verse 1",
        content: "When the pieces fall and the story breaks,\nWhen the pain runs deep and the heart aches,\nIn the shadows where the questions hide,\nI hold to the promise that You provide."
      },
      {
        type: "Pre-Chorus",
        content: "Every tear, every scar, every unspoken prayer,\nYou're weaving it together, beyond compare."
      },
      {
        type: "Chorus",
        content: "And we know that in all things,\nGod works for the good\nOf those who love Him, called according to His purpose.\nThrough the fire and the rain, in joy and in pain,\nAll things work for good—yes, we know!"
      },
      {
        type: "Verse 2",
        content: "When the road is twisted, plans fall apart,\nWhen the dreams I held slip from my heart,\nYou see the ending from where it began,\nTurning ashes to beauty in Your master plan."
      },
      {
        type: "Pre-Chorus",
        content: "Every tear, every scar, every unspoken prayer,\nYou're weaving it together, beyond compare."
      },
      {
        type: "Chorus",
        content: "And we know that in all things,\nGod works for the good\nOf those who love Him, called according to His purpose.\nThrough the fire and the rain, in joy and in pain,\nAll things work for good—yes, we know!"
      },
      {
        type: "Bridge",
        content: "No moment wasted, no trial in vain,\nYou're crafting redemption from every chain.\nFor those who love You, called by Your name,\nAll things, all things work for good the same...\nYes, all things work for good!"
      },
      {
        type: "Chorus",
        content: "And we know that in all things,\nGod works for the good\nOf those who love Him, called according to His purpose!\nThrough the fire and the rain, in joy and in pain,\nAll things work for good—yes, we know, we know!"
      },
      {
        type: "Outro",
        content: "All things... for the good...\nWe know, Lord... we know."
      }
    ]
  },
  "peace-of-god-8": {
    title: "Through Him",
    sections: [
      {
        type: "Verse 1",
        content: "When the mountains rise and the giants stand tall,\nWhen my strength is fading and I'm starting to fall,\nI don't fight alone, there's a power within,\nGreater than weakness, turning loss into win."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my might, not by my own,\nBut through the One who sits on the throne."
      },
      {
        type: "Chorus",
        content: "I can do all things, all things through Christ,\nWho gives me strength, who gives me life!\nNo limit, no fear, no chain can hold,\nThrough Him who strengthens, I'm bold and bold.\nI can do all this through Him who gives me strength!"
      },
      {
        type: "Verse 2",
        content: "When the race is long and the finish seems far,\nWhen the doubts are loud like a roaring war,\nHis power surges, lifting me high,\nTurning 'I can't' into wings to fly."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my might, not by my own,\nBut through the One who sits on the throne."
      },
      {
        type: "Chorus",
        content: "I can do all things, all things through Christ,\nWho gives me strength, who gives me life!\nNo limit, no fear, no chain can hold,\nThrough Him who strengthens, I'm bold and bold.\nI can do all this through Him who gives me strength!"
      },
      {
        type: "Bridge",
        content: "Through the impossible, through the fire and storm,\nHis strength is perfect when mine is worn.\nAll things, yes all things—victory is mine,\nIn Christ alone, I cross the line...\nI cross the line!"
      },
      {
        type: "Chorus",
        content: "I can do all things, all things through Christ,\nWho gives me strength, who gives me life!\nNo limit, no fear, no chain can hold,\nThrough Him who strengthens, I'm bold!\nI can do all this... through Him who gives me strength!\n(Through Him, through Him!)"
      },
      {
        type: "Outro",
        content: "Through Him who strengthens me...\nI can do all things."
      }
    ]
  },
  "peace-of-god-9": {
    title: "Strong and Courageous",
    sections: [
      {
        type: "Verse 1",
        content: "When the unknown calls and the giants loom high,\nWhen the fears arise and the doubts multiply,\nA voice from heaven breaks into the fight,\nCommanding my soul to stand in His might."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my power, but by His decree,\nHe goes before, He's here with me."
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—rise up today,\nThe Lord is with you all the way!"
      },
      {
        type: "Verse 2",
        content: "Through the raging rivers, across the burning sand,\nIn the heat of battle, I take my stand.\nNo turning back, no trembling in fear,\nHis promise echoes, drawing ever near."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my power, but by His decree,\nHe goes before, He's here with me."
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—rise up today,\nThe Lord is with you all the way!"
      },
      {
        type: "Bridge",
        content: "Wherever I walk, wherever I roam,\nIn valleys or victories, I'm never alone.\nHis presence my shield, His word my sword,\nStrong and courageous in the name of the Lord!\n(In the name of the Lord!)"
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—shout it out loud,\nThe Lord is with us, forever proud!"
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—shout it out loud,\nThe Lord is with us, forever proud!"
      },
      {
        type: "Outro",
        content: "Wherever you go...\nBe strong... be courageous...\nThe Lord is with you."
      }
    ]
  },
  "peace-of-god-10": {
    title: "Eternal Love",
    sections: [
      {
        type: "Verse 1",
        content: "In the beginning, love came down to earth,\nA humble stable, a miraculous birth.\nThe King of heaven in a manger lay,\nGod's heart revealed in the light of that day."
      },
      {
        type: "Pre-Chorus",
        content: "So great a love, beyond what words can say,\nHe came to save us, to show us the way."
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will never die—\nEternal life in Him."
      },
      {
        type: "Verse 2",
        content: "On a rugged cross, He bore our shame and sin,\nThe Lamb of God, where redemption begins.\nThe grave could not hold Him, He rose in victory,\nConquering death for you and me."
      },
      {
        type: "Pre-Chorus",
        content: "So great a love, beyond what words can say,\nHe came to save us, to show us the way."
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will never die—\nEternal life in Him."
      },
      {
        type: "Bridge",
        content: "From the manger to the cross, from the tomb to the throne,\nHis love pursues us, we're never alone.\nWhoever believes, the promise is true—\nNo perishing soul, just life ever new...\nLife ever new!"
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will never die—\nEternal life in Him."
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will shine forever—\nEternal life in Him...\nEternal life!"
      },
      {
        type: "Outro",
        content: "God so loved... He gave His Son...\nBelieve in Him... eternal life...\nForever, forever... in His love."
      }
    ]
  },
  "shadows-to-light-1": {
    title: "Valley of Tears",
    sections: [
      {
        type: "Intro",
        content: "(Instrumental: Soft piano melody, evoking tears falling, building faintly with strings.)"
      },
      {
        type: "Verse 1",
        content: "In the quiet of the night, when shadows steal my breath,\nA mother's heart is breaking, weighed down by loss and death.\nThe world feels like a valley, cold and endless gray,\nWhispers of tomorrow lost in yesterday.\nI've wandered far from laughter, forgotten how to pray,\nBut in this ache, I wonder if You'll light the way."
      },
      {
        type: "Pre-Chorus",
        content: "Oh Lord, my soul is weary, my tears have carved a stream,\nI lift my eyes to heaven, chasing a distant dream."
      },
      {
        type: "Chorus",
        content: "Even in this valley of tears, You're walking by my side,\nNo fear can hold me captive, for in You I confide.\nWeeping may endure the night, but joy comes with the morn,\nYour rod and staff, they comfort me, through every storm I'm borne.\nFrom shadows into light, You turn my sorrow's tide,\nIn Your arms, I find my strength, forever You'll provide."
      },
      {
        type: "Verse 2",
        content: "The days blur into silence, isolation's cruel chain,\nMemories like echoes, amplifying the pain.\nBut in the depths, I call Your name, recalling ancient words,\nA shepherd's voice that guides me, where hope is undeterred.\nNo trial can define me, no darkness seal my fate,\nFor You restore my spirit, and make the crooked straight."
      },
      {
        type: "Pre-Chorus",
        content: "Oh Lord, my soul is healing, Your whispers calm the sea,\nI surrender all my burdens, set my spirit free."
      },
      {
        type: "Chorus",
        content: "Even in this valley of tears, You're walking by my side,\nNo fear can hold me captive, for in You I confide.\nWeeping may endure the night, but joy comes with the morn,\nYour rod and staff, they comfort me, through every storm I'm borne.\nFrom shadows into light, You turn my sorrow's tide,\nIn Your arms, I find my strength, forever You'll provide."
      },
      {
        type: "Bridge",
        content: "And when the dawn is breaking, painting skies in gold,\nI see Your faithful promises, in stories yet untold.\nThough valleys come and valleys go, Your love remains the same,\nYou bind the brokenhearted, and call us by our name.\nNo more alone in silence, Your peace now guards my heart,\nFrom ashes rise redemption, a brand new, holy start."
      },
      {
        type: "Chorus",
        content: "Even in this valley of tears, You're walking by my side...\n(Repeat chorus with ad-libs: \"You're my light, my hope, my guide... Joy comes, joy comes in the morning...\")\n(Fade out with harmonious vocals and strings, ending on a resolved chord.)"
      }
    ]
  },
  "shadows-to-light-2": {
    title: "Chains Broken Free",
    sections: [
      {
        type: "Intro",
        content: "(Soft piano arpeggios intertwined with distant string swells, subtle chain echoes fading in and out, building anticipation.)"
      },
      {
        type: "Verse 1",
        content: "In the dungeon of my choices, where the shadows chain my soul,\nEchoes of forgotten promises, a heart that's lost control.\nAddiction's iron whispers, pulling me into the deep,\nRegrets like heavy shackles, stealing every dream I keep.\nI wandered in the wasteland, bound by lies I couldn't flee,\nTill Your light pierced the darkness, calling out to rescue me."
      },
      {
        type: "Pre-Chorus",
        content: "Oh God, my cries are rising, through the bars that hold me tight,\nYour mercy like a key, unlocking wrong to make it right."
      },
      {
        type: "Chorus",
        content: "Chains broken free, I'm rising in Your grace!\nChrist has set me loose from this captive place!\nNo longer enslaved, Your freedom is my song,\nYou proclaim release where the broken belong.\nFor liberty You came, to heal the shattered heart,\nIn Your name, we stand, a brand new start—\nChains broken free, eternally unchained!"
      },
      {
        type: "Verse 2",
        content: "Pages turning in the silence, Your Word a sword of light,\nCutting through the illusions, restoring wrong to right.\nI surrendered at the altar, where Your Spirit met my plea,\nFrom prisoner to pioneer, now walking wild and free.\nNo more hiding in the ruins, Your truth has set the stage,\nRedeeming every failure, turning night to golden page."
      },
      {
        type: "Pre-Chorus",
        content: "Oh God, Your power surging, shattering the night,\nI'm alive in Your victory, stepping into light."
      },
      {
        type: "Chorus",
        content: "Chains broken free, I'm rising in Your grace!\nChrist has set me loose from this captive place!\nNo longer enslaved, Your freedom is my song,\nYou proclaim release where the broken belong.\nFor liberty You came, to heal the shattered heart,\nIn Your name, we stand, a brand new start—\nChains broken free, eternally unchained!"
      },
      {
        type: "Instrumental Interlude",
        content: "(Piano melody with building string layers, evoking a moment of reflection and divine encounter—16 bars.)"
      },
      {
        type: "Bridge",
        content: "I was bound in endless cycles, but You declared the end,\nSent to bind the brokenhearted, on Your promise I depend.\nNow I shout to every captive, hear the Savior's call so clear:\nFreedom's not a distant echo—it's waiting for you here!\nRise up from the ashes, let His love ignite the flame,\nNo chain can defy the power of His name!\n(Spoken ad-lib over piano: \"Break every chain... in the name of Jesus...\")"
      },
      {
        type: "Final Chorus",
        content: "Chains broken free, I'm rising in Your grace!\n(With added harmonies and string swells)\nChrist has set me loose from this captive place!\nNo longer enslaved, Your freedom is my song...\n(Repeat full chorus with ad-libs: \"Unchained, unbroken, forever free... Proclaim it now, liberty!\")\nChains broken free, eternally unchained!"
      },
      {
        type: "Outro",
        content: "(Fading piano runs and string harmonies, with echoing vocals: \"Broken free... set free... in Your grace...\")"
      }
    ]
  },
  "shadows-to-light-3": {
    title: "Whispers in the Storm",
    sections: [
      {
        type: "Intro",
        content: "(Ambient: Distant thunder, rain on water, wind; piano enters with minor arpeggios, strings pad underneath.)"
      },
      {
        type: "Verse 1",
        content: "(Sparse piano + light guitar picking; soft, vulnerable vocals)\nOut on restless waters, where the shadows claim the night,\nWaves crash like my worries, stealing breath and stealing light.\nThe sky unleashes fury, thunder echoes every fear,\nMy fragile boat is breaking—Lord, are You anywhere near?\nI cling to splintered timber, heart pounding with the gale,\nCrying through the chaos, feeling like I'm bound to fail."
      },
      {
        type: "Pre-Chorus 1",
        content: "(Rising cello; vocals build tension)\nThe wind is screaming louder, lightning tears the dark apart,\nIn this raging tempest, where do I even start?"
      },
      {
        type: "Chorus 1",
        content: "(Strings swell in; gentle percussion; harmonious vocals)\nThen I hear Your whisper in the storm,\nA still, small voice that makes my spirit warm.\nNot in the mighty wind or fire, not in the quake's loud roar,\nBut gentle as a breath, You call me to the core.\nYour peace beyond all understanding guards my heart and mind,\nEven here amid the waves, Your perfect calm I find."
      },
      {
        type: "Verse 2",
        content: "(Piano + violin countermelody; calmer vocals)\nThe storm still circles 'round me, but a quiet starts to grow,\nYour words pierce through the thunder, like a light I didn't know.\nI bring my fears before You, in honest prayer I pour,\nNo more fighting on my own—I'm laying down the oar.\nThe horizon holds a promise, though the night feels endless still,\nYour presence is my harbor, bending chaos to Your will."
      },
      {
        type: "Pre-Chorus 2",
        content: "(Fuller strings; softer, surrendered vocals)\nNo anxious thoughts can drown me when I fix my eyes on Thee,\nIn surrender, Lord, Your whisper sets my spirit free."
      },
      {
        type: "Chorus 2",
        content: "(Richer layers; slight dynamic lift)\nYes, I hear Your whisper in the storm,\nA still, small voice that makes my spirit warm.\nNot in the mighty wind or fire, not in the quake's loud roar,\nBut gentle as a breath, You call me to the core.\nYour peace beyond all understanding guards my heart and mind,\nEven here amid the waves, Your perfect calm I find."
      },
      {
        type: "Instrumental Interlude",
        content: "(Piano leads, strings weave; storm sounds nearly gone)"
      },
      {
        type: "Bridge",
        content: "(Strip to piano; whisper vocals at start, building with strings)\nAfter the wind has faded, after the fire dies,\nAfter the earth stops shaking, there Your gentle voice arises...\nYou hush the raging waters, You quiet every fear,\nIn the silence, Lord, I know that You are here.\n(Crescendo: Full strings enter)\nYou are here... You are here..."
      },
      {
        type: "Final Chorus",
        content: "(Expansive: All instruments; ad-libs and backups)\nI hear Your whisper in the storm...\nOh, I hear Your whisper calling me home...\nNot in the wind or fire, but soft and ever sure,\nYour peace beyond all understanding—pure.\nGuards my heart, guards my mind, through the waves I find...\nYour calm, Your calm, forever mine."
      },
      {
        type: "Outro",
        content: "(Piano resolves; strings fade; soft wave sounds return peacefully)\n(Ad-lib: \"Your whisper... in the storm... Your peace...\")\n(End on sustained piano chord.)"
      }
    ]
  },
  "shadows-to-light-4": {
    title: "Rise from the Ashes",
    sections: [
      {
        type: "Intro",
        content: "(Piano arpeggios rising gently, strings fade in softly.)"
      },
      {
        type: "Verse 1",
        content: "(Intimate, storytelling vocal over piano and light guitar)\nI watched my dreams turn to dust in the flame,\nBetrayal's fire left nothing the same.\nYears of building, now scattered and gone,\nIn the silence of ruin, I felt so alone.\nTears soaked the ashes where hope used to stand,\nWhispering questions I couldn't understand."
      },
      {
        type: "Pre-Chorus",
        content: "(Building percussion, rising strings)\nBut there on my knees, in the heart of the pain,\nI lifted my broken and called out Your name."
      },
      {
        type: "Chorus",
        content: "(Full piano drive, soaring strings, harmonies join)\nYou give beauty for ashes, joy for my mourning,\nA crown of glory where despair was forming.\nOil of gladness pours over my soul,\nFrom the ruins You rise me, You make me whole!\nIn all things You're working, turning loss into gain,\nI'm rising from ashes, forever changed!"
      },
      {
        type: "Verse 2",
        content: "(Add cello warmth, vocal with more resolve)\nYou gathered the fragments I thought were too small,\nRedeemed every tear, every rise and every fall.\nWhat was meant to destroy became part of Your plan,\nRefined in the fire, now I firmly stand.\nYour grace like a river washing over the scars,\nTurning darkness to dawn, guiding me through the stars."
      },
      {
        type: "Pre-Chorus",
        content: "(Stronger build, fuller percussion)\nNow I see Your redemption in every broken place,\nYour love never failing, amazing grace."
      },
      {
        type: "Chorus",
        content: "(Even fuller strings, layered harmonies)\nYou give beauty for ashes, joy for my mourning,\nA crown of glory where despair was forming.\nOil of gladness pours over my soul,\nFrom the ruins You rise me, You make me whole!\nIn all things You're working, turning loss into gain,\nI'm rising from ashes, forever changed!"
      },
      {
        type: "Bridge",
        content: "(Start sparse: piano and lead vocal; build gradually with strings/percussion)\nIf you're walking through fire, feeling the burn,\nHold on to His promise—your season will turn!\nHe trades sorrow for dancing, ashes for praise,\nGet ready to rise in His glorious ways!\nRise up! Rise up! Your story's not done...\nRise up! Rise up! In the light of the Son!"
      },
      {
        type: "Instrumental Break",
        content: "(Piano leads with string swells – moment of uplift)"
      },
      {
        type: "Chorus (Final)",
        content: "(Maximum energy: full band, ad-libs, gang vocals)\nYou give beauty for ashes, joy for my mourning...\n(Ad-libs: \"Rise up now! Beauty for ashes!\")\nA crown of glory where despair was forming...\nOil of gladness pours over my soul!\nFrom the ruins You rise me, You make me whole!\nIn all things You're working... turning loss into gain...\nI'm rising from ashes! Rising from ashes!\nForever changed!"
      },
      {
        type: "Outro",
        content: "(Piano resolving, strings fading, soft echoes)\n(Vocal echoes: \"Rising... forever changed... Beauty for ashes...\")"
      }
    ]
  },
  "shadows-to-light-5": {
    title: "Eternal Anchor",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano, warm and reflective; faint string pad underneath toward the end)"
      },
      {
        type: "Verse 1",
        content: "(Intimate, storytelling delivery)\nI've traveled many roads, child, through sunshine and through rain,\nCarried heavy burdens, felt the weight of grief and pain.\nDoubts have tried to sway me, storms have rocked my soul,\nYet every step I've taken, Your hand has kept me whole.\nLooking back across the years, Your faithfulness I see—\nA thread of grace unbroken, weaving hope through me."
      },
      {
        type: "Chorus 1",
        content: "(Warm, building assurance)\nThis hope is my eternal anchor, firm and secure within,\nHolding fast through every tempest, safe beyond the wind.\nMy soul is stayed on Your promise, unchanging and so true,\nTill the day I see You face to face, my journey ends in You.\nNo more death, no mourning, no crying, no more pain—\nAll things new in Your presence, forever I will reign."
      },
      {
        type: "Verse 2",
        content: "(Gentle, mentoring tone)\nSo listen, weary traveler, when shadows cloud your way,\nThe night feels long and endless, but dawn will bring the day.\nLay your fears upon the Savior, He's faithful to the end,\nEvery wound becomes a story where His glory begins.\nI've learned through all my wandering, His love will never fail—\nThe anchor holds forever, through every storm and gale."
      },
      {
        type: "Chorus 2",
        content: "(Lift slightly, choir joins softly on background \"oohs\" and responses)\nThis hope is my eternal anchor, firm and secure within,\nHolding fast through every tempest, safe beyond the wind.\nMy soul is stayed on Your promise, unchanging and so true,\nTill the day I see You face to face, my journey ends in You.\nNo more death, no mourning, no crying, no more pain—\nAll things new in Your presence, forever I will reign."
      },
      {
        type: "Bridge Part 1",
        content: "(Very soft, almost spoken-sung over solo piano)\nAnd I can almost hear it now, the saints in endless praise,\nA river bright as crystal flowing through eternal days..."
      },
      {
        type: "Bridge Part 2",
        content: "(Gradual swell – strings enter, choir builds)\nHe wipes away every tear from our eyes,\nThe old has gone, behold the new has arrived!\nHallelujah rising, voices joined as one—\nThe battle's won, the victory is come!"
      },
      {
        type: "Chorus 3",
        content: "(Full, triumphant – choir strong, strings soaring)\nThis hope is my eternal anchor, firm and secure within,\nHolding fast through every tempest, safe beyond the wind.\nMy soul is stayed on Your promise, unchanging and so true,\nTill the day I see You face to face, my journey ends in You!"
      },
      {
        type: "Final Chorus / Tag",
        content: "(Peak, then gentle decrescendo)\nNo more death, no mourning, no crying, no more pain...\n(Choir response: No more pain...)\nAll things new in Your presence...\n(Ad-lib: Forever, Lord... forever I will reign...)\nEternal anchor... my soul is safe in You..."
      },
      {
        type: "Outro",
        content: "(Piano returns to intro motif, strings and choir fade on sustained \"Amen...\" harmony)"
      }
    ]
  },
  "shadows-to-light-6": {
    title: "Wilderness Road",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano melody, delicate and wandering; faint strings enter halfway.)"
      },
      {
        type: "Verse 1",
        content: "Dry ground beneath my feet, the sun beats down for days,\nThirsting in this wilderness, lost in endless haze.\nYears of circling questions, feeling far from home,\nVoices whisper \"forgotten,\" as I walk alone.\nEvery step feels heavier, hope a distant star,\nWondering if You'll meet me, right where You are."
      },
      {
        type: "Pre-Chorus",
        content: "But in the silence, Lord, I hear You call my name,\nReminding me Your mercy isn't bound by shame."
      },
      {
        type: "Chorus",
        content: "On this wilderness road, You provide each day,\nManna falling gently, teaching me Your way.\nThough the desert surrounds me, Your promise still holds true,\nYou'll lead me through the dryness, bring me safely to You.\nOne step, one breath, one grace at a time,\nYou're turning this wilderness into holy design."
      },
      {
        type: "Verse 2",
        content: "Morning brings small mercies, bread I did not earn,\nWater from the hard rock, lessons I now learn.\nRavens bring provision, clouds by day, fire by night,\nIn the waiting and the wanting, You restore my sight.\nNo longer just surviving, but beginning to believe,\nThat every barren season has a purpose underneath."
      },
      {
        type: "Pre-Chorus",
        content: "Now my heart is opening, like the desert rain,\nFeeling Your compassion washing over pain."
      },
      {
        type: "Chorus",
        content: "On this wilderness road, You provide each day,\nManna falling gently, teaching me Your way.\nThough the desert surrounds me, Your promise still holds true,\nYou'll lead me through the dryness, bring me safely to You.\nOne step, one breath, one grace at a time,\nYou're turning this wilderness into holy design."
      },
      {
        type: "Bridge",
        content: "(Piano softens, then strings slowly build)\nAnd I see it coming, flowers in the sand,\nRivers in the wasteland, blooming by Your hand.\nThe wilderness rejoicing, the parched land glad and free,\nWhat was meant to break me has only drawn me to my knees...\nNow rising, now blooming, forever changed by grace!\n(Full strings and light guitar swell in)"
      },
      {
        type: "Chorus (Final)",
        content: "On this wilderness road, You provided each day,\nManna fell so faithful, You never looked away.\nNow the desert behind me, Your promise proved so true,\nYou led me through the dryness, brought me safely to You!\nEvery step, every breath, every grace divine,\nYou've turned my wilderness into holy design...\n(Ad-libs: \"Blooming now... blooming now... By Your hand... holy design...\")"
      },
      {
        type: "Outro",
        content: "(Piano returns softly, strings lingering and fading: gentle repeat of \"Holy design...\")"
      }
    ]
  },
  "shadows-to-light-7": {
    title: "The Prodigal's Return",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano, slow and wistful arpeggios; faint distant strings hint at hope.)"
      },
      {
        type: "Verse 1",
        content: "I took what You gave me and ran far away,\nChasing the shadows that promised the day.\nSpent every blessing on fleeting delight,\nWoke up in darkness, no warmth in the night.\nEmpty and broken, far from Your door,\nA stranger to mercy, hungry for more."
      },
      {
        type: "Pre-Chorus",
        content: "The mirror showed ruin, the silence screamed loud,\nHow did I fall so far from the crowd?"
      },
      {
        type: "Chorus",
        content: "But I'm coming home, Father, with nothing to bring,\nJust a heart that remembers the love You would sing.\nI'll say I have sinned against heaven and You,\nI'm no longer worthy to be called son, it's true.\nYet even from far off, I know You will see,\nAnd run to restore what's left of me."
      },
      {
        type: "Verse 2",
        content: "Pigs in the mud became my closest friends,\nDreaming of husks while my true portion spends.\nThen in the silence, Your voice broke through clear,\n'Arise and go home—there's no judgment here.'\nWith trembling steps, I turned toward the light,\nLeaving the far country, ending the fight."
      },
      {
        type: "Pre-Chorus",
        content: "Grace like a river began to unfold,\nPulling this prodigal out of the cold."
      },
      {
        type: "Chorus",
        content: "Yes, I'm coming home, Father, with nothing to bring,\nJust a heart that remembers the love You would sing.\nI'll say I have sinned against heaven and You,\nI'm no longer worthy to be called son, it's true.\nYet even from far off, I know You will see,\nAnd run to restore what's left of me."
      },
      {
        type: "Bridge",
        content: "(Piano softens, almost solo; vocals tender and tearful)\nBut You saw me coming while still far away,\nYou ran without waiting for words I would say.\nYour arms open wide, robe and ring in Your hand,\nA feast and forgiveness no one understands...\n(Strings and light percussion build joyfully)\nKill the fatted calf, let the music arise!\nCelebrate mercy—my son was dead, now alive!\nLost and now found, in Your house there is room,\nHeaven is singing this prodigal's tune!"
      },
      {
        type: "Chorus (Final)",
        content: "I'm home, oh Father, You gave everything,\nRobed in Your mercy, Your love makes me sing!\nNo more unworthy—You call me Your own,\nSeated with honor at Your table, not alone.\nFrom the far country, Your grace carried me,\nForever restored, forever I'm free!\n(Ad-libs: \"I'm home... I'm home... Your child again... Running to me... Grace, amazing grace...\")"
      },
      {
        type: "Outro",
        content: "(Piano returns gently, strings soaring then fading; soft vocal echoes: \"Forever I'm home... Forever Your own...\")"
      }
    ]
  },
  "shadows-to-light-9": {
    title: "Oil of Gladness",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano, slow and somber chords; faint cello strings enter midway.)"
      },
      {
        type: "Verse 1",
        content: "The shadows fell so heavy when he slipped away,\nLeft me in the silence, no words left to say.\nJoy felt like a stranger, stolen in the night,\nWearing sackcloth daily, hidden from the light.\nTears became my portion, mourning my old friend,\nWondering if gladness would ever come again."
      },
      {
        type: "Pre-Chorus",
        content: "But hands of faithful brothers laid upon my head,\nPrayers rising softly where my tears were shed."
      },
      {
        type: "Chorus",
        content: "You poured the oil of gladness over sorrow's crown,\nTurned my spirit's despair to a garment of renown.\nInstead of heavy mourning, a spirit full of praise,\nYou're clothing me in beauty through Your amazing grace.\nOil of gladness flowing, healing every part,\nRestoring joy forever deep within my heart."
      },
      {
        type: "Verse 2",
        content: "Friends gathered 'round me, sharing in my pain,\nWhispers of Your promise like a gentle rain.\nSlowly something shifted, light began to break,\nPurpose rising softly for others' sake.\nFrom the depths of grieving, a new song You gave,\nTurning broken pieces into lives to save."
      },
      {
        type: "Pre-Chorus",
        content: "Your touch so tender, anointing what was dry,\nBreathing life and laughter where I used to cry."
      },
      {
        type: "Chorus",
        content: "You poured the oil of gladness over sorrow's crown,\nTurned my spirit's despair to a garment of renown.\nInstead of heavy mourning, a spirit full of praise,\nYou're clothing me in beauty through Your amazing grace.\nOil of gladness flowing, healing every part,\nRestoring joy forever deep within my heart."
      },
      {
        type: "Bridge",
        content: "(Piano eases back; vocals vulnerable then rising)\nYou turned my wailing into dancing, removed the sackcloth gray,\nClothed me with Your joy unspeakable that nothing takes away...\n(Strings and percussion build joyfully)\nNow I'm moving to the rhythm of Your mercy ever new,\nServing in the overflow of all You've brought me through!\nGladness rising, dancing breaking free!"
      },
      {
        type: "Chorus (Final)",
        content: "You poured the oil of gladness over sorrow's crown!\nTurned my spirit's despair to a garment of renown!\nNo more heavy mourning—only spirits full of praise,\nClothed in beauty forever through Your amazing grace!\nOil of gladness flowing, overflowing now,\nJoy unspeakable—I'm dancing in it now!\n(Ad-libs: \"Gladness flowing... Garment of praise... Dancing, dancing... Thank You, Lord...\")"
      },
      {
        type: "Outro",
        content: "(Piano leads warmly, strings soaring then gently fading; soft echoes: \"Oil of gladness... Forever joy...\")"
      }
    ]
  },
  "shadows-to-light-8": {
    title: "Overcomer's Crown",
    sections: [
      {
        type: "Intro",
        content: "(Grand piano chords ringing out; strings swell majestically underneath.)"
      },
      {
        type: "Verse 1",
        content: "We walked through the valleys, carried heavy chains,\nFaced the raging storms and endured the flames.\nWandered in the wilderness, rose from ashes cold,\nSang inside the prison till freedom took hold.\nEvery tear a chapter, every scar a line,\nIn the book of redemption that Your hand designed."
      },
      {
        type: "Pre-Chorus",
        content: "But we held on tightly to the promise You gave,\nThrough every trial, Your power to save."
      },
      {
        type: "Chorus",
        content: "We are overcomers by the blood of the Lamb,\nVictors in the battle because of who I AM!\nPersevering faithful till the race is run,\nNow we hear You calling, \"Faithful servant, well done!\"\nOvercomer's crown—shining bright and true,\nWe lay every burden down and worship You!"
      },
      {
        type: "Verse 2",
        content: "No more mourning mornings, no more midnight fears,\nEvery chain is broken, You've wiped away our tears.\nFrom the prodigal's returning to gladness poured like oil,\nEvery story woven in Your grace without toil.\nWe stand together singing, voices lifted high,\nLooking to the heavens where our prize will never die."
      },
      {
        type: "Pre-Chorus",
        content: "Hold fast to the promise—Your word will never fail,\nThe crown of life is waiting beyond the final veil."
      },
      {
        type: "Chorus",
        content: "We are overcomers by the blood of the Lamb,\nVictors in the battle because of who I AM!\nPersevering faithful till the race is run,\nNow we hear You calling, \"Faithful servant, well done!\"\nOvercomer's crown—shining bright and true,\nWe lay every burden down and worship You!"
      },
      {
        type: "Bridge",
        content: "(Piano drives with intensity; vocals bold and rallying)\nSo hold on, believer—don't let go of your crown!\nThe enemy trembles as Your glory comes down!\nWe've fought the good fight, we've kept the faith,\nNow the gates are open wide to eternal day!\n(Full orchestral explosion—strings, percussion, guitar)\nCrown of life, crown of righteousness, crown of glory divine—\nForever on our heads, forever Yours and mine!"
      },
      {
        type: "Chorus (Final)",
        content: "We are overcomers by the blood of the Lamb!\nVictors forever because of who I AM!\nPersevering faithful—now the race is won!\nWe hear You calling, \"My child, well done!\"\nOvercomer's crown—shining bright and true!\nWe lay every burden down...\n(Extended with ad-libs: \"We worship You! Overcomers! Victors in Your name! Crown of life forever! Well done, well done!\")\nForever we worship You!"
      },
      {
        type: "Outro",
        content: "(Grand piano and soaring strings; layered echoes fading: \"Overcomer's crown... Worship You... Forever... Amen.\")"
      }
    ]
  },
  "shadows-to-light-10": {
    title: "Light in the Prison",
    sections: [
      {
        type: "Intro",
        content: "(Driving piano riff with subtle rhythmic pulse; faint metallic echoes fade out as strings hint underneath.)"
      },
      {
        type: "Verse 1",
        content: "Locked behind these bars of sorrow, midnight weighs me down,\nChains of fear and grief surround me, no escape I've found.\nWalls are cold and closing tighter, silence screams my name,\nEvery hope feels buried deeper in this place of shame.\nYet something stirs within me, a fire refusing night,\nA song that's rising slowly, daring to ignite."
      },
      {
        type: "Pre-Chorus",
        content: "Though the darkness presses harder, I won't stay silent here,\nI'll lift my voice in worship—Your presence drawing near."
      },
      {
        type: "Chorus",
        content: "We sing in the prison, at midnight we raise our praise!\nHands lifted high in the darkness, Your name above the chains!\nLight breaks through the shadows when we choose to glorify,\nDoors will shake and open as our worship fills the sky!\nHallelujah in the prison—freedom's coming soon,\nWe're singing 'til the breakthrough, under heaven's moon!"
      },
      {
        type: "Verse 2",
        content: "Paul and Silas knew this secret, wounded yet they sang,\nEarth began to tremble when their voices rang.\nSo I'll join the midnight chorus, though the night is long,\nEvery note a weapon, turning weak to strong.\nNo cell can hold Your Spirit, no chain can bind Your power,\nPraise becomes the earthquake in this desperate hour."
      },
      {
        type: "Pre-Chorus",
        content: "The enemy is trembling—he can't stop what we've begun,\nGlory rising higher 'til the victory is won."
      },
      {
        type: "Chorus",
        content: "We sing in the prison, at midnight we raise our praise!\nHands lifted high in the darkness, Your name above the chains!\nLight breaks through the shadows when we choose to glorify,\nDoors will shake and open as our worship fills the sky!\nHallelujah in the prison—freedom's coming soon,\nWe're singing 'til the breakthrough, under heaven's moon!"
      },
      {
        type: "Bridge",
        content: "(Piano intensifies rhythmically; vocals bold and declarative)\nSuddenly a shaking—foundations start to move!\nChains are falling, breaking, Your power bursting through!\nDoors fly wide before us, light floods every cell,\nEven guards are listening to the story we will tell...\n(Full strings and percussion explode in)\nSalvation in the prison—Your glory on display!\nWe will keep on singing 'til the night turns into day!"
      },
      {
        type: "Chorus (Final)",
        content: "We sing in the prison, at midnight we raise our praise!\nHands lifted high—forever Your name we raise!\nLight shattered the shadows, You have glorified Your name,\nDoors are wide before us—nothing ever is the same!\nHallelujah in the prison—freedom's here right now!\nWe're singing hallelujah—every chain is broken down!\n(Ad-libs: \"Praise Him in the prison... Doors are open wide... Freedom, freedom... Hallelujah!\")"
      },
      {
        type: "Outro",
        content: "(Piano leads joyfully, strings soaring then gently resolving; soft echoes: \"We raise our praise... Hallelujah...\")"
      }
    ]
  }
};

// Function to get lyrics for a specific track
const getLyricsForTrack = (trackId: string) => {
  return lyricsData[trackId] || null;
};

// Audio Player component that always renders (invisible)
function AudioPlayer() {
  const { audioRef } = useMusic();

  return (
    <audio
      ref={audioRef}
      preload="metadata"
      style={{ display: 'none' }}
    />
  );
}

export default function BottomPlayer() {
  const { state, playTrack, togglePlayPause, seekTo, setVolume, nextTrack, previousTrack, toggleShuffle, setRepeat } = useMusic();
  const [expandedView, setExpandedView] = useState<'none' | 'queue' | 'lyrics'>('none');
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState<number | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const calculateProgressTime = (clientX: number): number => {
    if (!progressRef.current || state.duration === 0) return 0;
    const rect = progressRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    return percentage * state.duration;
  };

  const handleProgressStart = (clientX: number) => {
    setIsDragging(true);
    const time = calculateProgressTime(clientX);
    setDragTime(time);
  };

  const handleProgressMove = (clientX: number) => {
    if (!isDragging) return;
    const time = calculateProgressTime(clientX);
    setDragTime(time);
  };

  const handleProgressEnd = () => {
    if (isDragging && dragTime !== null) {
      seekTo(dragTime);
    }
    setIsDragging(false);
    setDragTime(null);
  };

  const handleProgressMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleProgressStart(e.clientX);
    
    const handleMouseMove = (e: MouseEvent) => {
      handleProgressMove(e.clientX);
    };
    
    const handleMouseUp = () => {
      handleProgressEnd();
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleProgressTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleProgressStart(touch.clientX);
  };

  const handleProgressTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleProgressMove(touch.clientX);
  };

  const handleProgressTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleProgressEnd();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return; // Don't handle click if we just finished dragging
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const time = percentage * state.duration;
    seekTo(time);
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    setVolume(percentage);
  };

  const progressPercentage = isDragging && dragTime !== null && state.duration > 0
    ? (dragTime / state.duration) * 100
    : state.duration > 0
    ? (state.currentTime / state.duration) * 100
    : 0;


  return (
    <>
      {/* Audio Player - always rendered */}
      <AudioPlayer />

      {/* Visual Player - only rendered when there's a track */}
      {state.currentTrack && (
        <>
          {/* Expanded Content */}
          <AnimatePresence>
            {expandedView !== 'none' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: expandedView === 'queue' ? '60vh' : '70vh', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed bottom-[72px] sm:bottom-[80px] bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-30 overflow-hidden responsive-expanded-panel"
              >
                {expandedView === 'queue' && (
                  <div className="h-full flex flex-col">
                    <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Queue</h3>
                        <button
                          onClick={() => setExpandedView('none')}
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 touch-manipulation"
                        >
                          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                      {state.queue.length === 0 ? (
                        <div className="p-8 sm:p-12 text-center text-gray-500 dark:text-gray-400">
                          <svg className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                          </svg>
                          <p className="text-base sm:text-lg">No songs in queue</p>
                          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Add tracks to start listening</p>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {/* Now Playing */}
                          <div>
                            <h4 className="px-4 sm:px-6 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Now Playing
                            </h4>
                            <div className="px-4 sm:px-6">
                              {state.currentTrack && (
                                <div className="p-3 sm:p-4 flex items-center gap-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
                                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded overflow-hidden flex-shrink-0">
                                    <Image
                                      src={state.currentTrack.coverImage}
                                      alt={state.currentTrack.album}
                                      width={48}
                                      height={48}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium text-primary-700 dark:text-primary-300 truncate text-sm sm:text-base">
                                      {state.currentTrack.title}
                                    </p>
                                    <p className="text-xs sm:text-sm text-primary-600 dark:text-primary-400 truncate">
                                      {state.currentTrack.artist} • {state.currentTrack.album}
                                    </p>
                                  </div>
                                  {state.isPlaying && (
                                    <div className="flex gap-1">
                                      <div className="w-1 h-3 sm:h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: "0ms" }} />
                                      <div className="w-1 h-3 sm:h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
                                      <div className="w-1 h-3 sm:h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Up Next */}
                          {state.queue.length > 1 && (
                            <div>
                              <h4 className="px-4 sm:px-6 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Up Next
                              </h4>
                              <div className="space-y-1">
                                {state.queue.map((track, index) => {
                                  if (index === state.currentIndex) return null; // Skip current track
                                  return (
                                    <div
                                      key={`${track.id}-${index}`}
                                      onClick={() => playTrack(track)}
                                      className="px-4 sm:px-6 py-2 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer touch-manipulation rounded-lg mx-2"
                                    >
                                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded overflow-hidden flex-shrink-0">
                                        <Image
                                          src={track.coverImage}
                                          alt={track.album}
                                          width={40}
                                          height={40}
                                          className="w-full h-full object-cover"
                                        />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate text-sm sm:text-base text-gray-900 dark:text-white">
                                          {track.title}
                                        </p>
                                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                                          {track.artist} • {track.album}
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {expandedView === 'lyrics' && (
                  <div className="h-full flex flex-col">
                    <div className="flex-shrink-0 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium tracking-wide uppercase">
                          {state.currentTrack ? getLyricsForTrack(state.currentTrack.id)?.title || state.currentTrack.title : 'Lyrics'}
                        </h3>
                        <button
                          onClick={() => setExpandedView('none')}
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors touch-manipulation"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-6 py-8 scroll-smooth min-h-0">
                      <div className="max-w-none">
                        {state.currentTrack && (() => {
                          const lyrics = getLyricsForTrack(state.currentTrack.id);
                          if (!lyrics) return null;

                          return (
                            <div className="space-y-12">
                              {lyrics.sections.map((section, index) => (
                                <div key={index}>
                                  <h4 className="text-gray-400 dark:text-gray-500 text-xs font-medium uppercase tracking-wider mb-6">
                                    {section.type}
                                  </h4>
                                  <p className={`leading-relaxed whitespace-pre-line font-light ${
                                    section.content.includes('(Same as above)') || section.content.includes('Same as above')
                                      ? 'text-gray-600 dark:text-gray-400 text-base italic'
                                      : 'text-gray-900 dark:text-white text-lg'
                                  }`}>
                                    {section.content}
                                  </p>
                                </div>
                              ))}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

      {/* Bottom Player */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-40 shadow-lg"
      >
        {/* Progress Bar */}
        <div className="h-1 bg-gray-200 dark:bg-gray-700 relative">
          <div
            className="absolute top-0 left-0 h-full bg-primary-500 dark:bg-primary-400 transition-all duration-100"
            style={{ width: `${progressPercentage}%`, transition: isDragging ? 'none' : 'all 0.1s' }}
          />
          <div
            ref={progressRef}
            className="absolute inset-0 cursor-pointer touch-none select-none"
            onClick={handleProgressClick}
            onMouseDown={handleProgressMouseDown}
            onTouchStart={handleProgressTouchStart}
            onTouchMove={handleProgressTouchMove}
            onTouchEnd={handleProgressTouchEnd}
          />
          {/* Draggable Dot */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 bg-primary-500 dark:bg-primary-400 rounded-full shadow-lg cursor-grab active:cursor-grabbing hover:scale-110 transition-transform touch-none z-10 border-2 border-white dark:border-gray-900"
            style={{ 
              left: `${progressPercentage}%`,
              transition: isDragging ? 'none' : 'left 0.1s, transform 0.2s'
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              handleProgressMouseDown(e);
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              handleProgressTouchStart(e);
            }}
          />
        </div>

        <div className="px-3 sm:px-4 py-2 sm:py-3">
          <div className="flex items-center justify-between max-w-screen-xl mx-auto gap-2 sm:gap-4">
            {/* Track Info - Mobile optimized */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 max-w-[40%] sm:max-w-none">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={state.currentTrack.coverImage}
                  alt={state.currentTrack.album}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 hidden sm:block">
                <p className="font-medium text-gray-900 dark:text-white truncate text-sm sm:text-base">
                  {state.currentTrack.title}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                  {state.currentTrack.artist} • {state.currentTrack.album}
                </p>
              </div>
              {/* Mobile track info - simplified */}
              <div className="min-w-0 flex-1 sm:hidden">
                <p className="font-medium text-gray-900 dark:text-white truncate text-sm">
                  {state.currentTrack.title}
                </p>
              </div>
            </div>

            {/* Controls - Mobile optimized */}
            <div className="flex flex-col items-center gap-1 sm:gap-2 flex-1 max-w-md">
              {/* Main Controls */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Shuffle - Visible on all screens */}
                <button
                  onClick={toggleShuffle}
                  className={`flex p-1 sm:p-1.5 rounded-full transition-colors touch-manipulation ${
                    state.shuffle
                      ? "text-primary-500 hover:text-primary-600"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  }`}
                  title="Shuffle"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.54 9.49l-7.07-7.07c-.36-.36-.97-.36-1.33 0-.36.36-.36.97 0 1.33l2.83 2.83H3c-.55 0-1 .45-1 1s.45 1 1 1h9.97l-2.83 2.83c-.36.36-.36.97 0 1.33.36.36.97.36 1.33 0l7.07-7.07c.36-.36.36-.97 0-1.33zM5.46 14.51l7.07 7.07c.36.36.97.36 1.33 0 .36-.36.36-.97 0-1.33l-2.83-2.83H21c.55 0 1-.45 1-1s-.45-1-1-1H10.03l2.83-2.83c.36-.36.36-.97 0-1.33-.36-.36-.97-.36-1.33 0l-7.07 7.07c-.36.36-.36.97 0 1.33z"/>
                  </svg>
                </button>

                {/* Previous */}
                <button
                  onClick={previousTrack}
                  className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors touch-manipulation"
                  title="Previous"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
                  </svg>
                </button>

                {/* Play/Pause */}
                <button
                  onClick={togglePlayPause}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-full flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-xl flex-shrink-0 touch-manipulation"
                  title={state.isPlaying ? "Pause" : "Play"}
                >
                  {state.isLoading ? (
                    <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : state.isPlaying ? (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={nextTrack}
                  className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors touch-manipulation"
                  title="Next"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                  </svg>
                </button>

                {/* Repeat - Visible on all screens */}
                <button
                  onClick={() => {
                    const modes = ["off", "all", "one"] as const;
                    const currentIndex = modes.indexOf(state.repeat);
                    const nextMode = modes[(currentIndex + 1) % modes.length];
                    setRepeat(nextMode);
                  }}
                  className={`flex p-1 sm:p-1.5 rounded-full transition-colors touch-manipulation ${
                    state.repeat !== "off"
                      ? "text-primary-500 hover:text-primary-600"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  }`}
                  title={`Repeat ${state.repeat === "off" ? "off" : state.repeat === "all" ? "all" : "one"}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
                    {state.repeat === "one" && (
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                    )}
                  </svg>
                </button>
              </div>

              {/* Progress Time - Mobile optimized */}
              <div className="flex items-center gap-1 sm:gap-2 text-xs text-gray-500 dark:text-gray-400 font-mono w-full">
                <span className="w-8 sm:w-10 text-right text-xs sm:text-sm">
                  {formatTime(isDragging && dragTime !== null ? dragTime : state.currentTime)}
                </span>
                <div className="flex-1 relative">
                  <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gray-400 dark:bg-gray-500 rounded-full transition-all duration-100"
                      style={{ width: `${progressPercentage}%`, transition: isDragging ? 'none' : 'all 0.1s' }}
                    />
                  </div>
                </div>
                <span className="w-8 sm:w-10 text-left text-xs sm:text-sm">{formatTime(state.duration)}</span>
              </div>
            </div>

            {/* Volume & Queue - Mobile optimized */}
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1 justify-end">
              {/* Volume - Hidden on small screens, simplified on medium */}
              <div className="hidden md:flex items-center gap-2">
                <button
                  onClick={() => setVolume(state.volume > 0 ? 0 : 0.7)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
                  title={state.volume === 0 ? "Unmute" : "Mute"}
                >
                  {state.volume === 0 ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                    </svg>
                  )}
                </button>
                <div className="w-16 sm:w-20 relative">
                  <div
                    ref={volumeRef}
                    className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full cursor-pointer relative"
                    onClick={handleVolumeClick}
                  >
                    <div
                      className="absolute top-0 left-0 h-full bg-gray-400 dark:bg-gray-500 rounded-full transition-all duration-100"
                      style={{ width: `${state.volume * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Mobile volume toggle */}
              <button
                onClick={() => setVolume(state.volume > 0 ? 0 : 0.7)}
                className="md:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 touch-manipulation"
                title={state.volume === 0 ? "Unmute" : "Mute"}
              >
                {state.volume === 0 ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                )}
              </button>

              {/* Lyrics - Show for songs that have lyrics */}
              {state.currentTrack && getLyricsForTrack(state.currentTrack.id) && (
                <button
                  onClick={() => setExpandedView(expandedView === 'lyrics' ? 'none' : 'lyrics')}
                  className={`p-1.5 sm:p-2 touch-manipulation transition-colors ${
                    expandedView === 'lyrics'
                      ? "text-primary-500"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  }`}
                  title="Lyrics"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                </button>
              )}

              {/* Queue */}
              <button
                onClick={() => setExpandedView(expandedView === 'queue' ? 'none' : 'queue')}
                className={`p-1.5 sm:p-2 touch-manipulation transition-colors ${
                  expandedView === 'queue'
                    ? "text-primary-500"
                    : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                }`}
                title="Queue"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
        </>
      )}
    </>
  );
}
