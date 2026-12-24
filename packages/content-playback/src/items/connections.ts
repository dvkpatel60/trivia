import type { ConnectionsItem } from "@curio/core";

/**
 * Sixteen tiles, four groups of four.
 *
 * Every tile genuinely belongs to the group that claims it — where a
 * category only has three real members, the group is built from something
 * else rather than padded with a fourth that does not fit.
 *
 * The craft is in the overlaps: Rahman belongs beside the composers and
 * beside the Oscar winners; Shreya sings for Bhansali and sings ghazals;
 * Gulzar wrote words for a film he also directed.
 */
export const connections: ConnectionsItem[] = [
  {
    groups: [
      { label: "Composers", members: ["Pritam", "Amit Trivedi", "Sneha Khanwalkar", "Shantanu Moitra"] },
      { label: "Playback singers", members: ["Arijit Singh", "Shreya Ghoshal", "Sonu Nigam", "Sunidhi Chauhan"] },
      { label: "Lyricists", members: ["Gulzar", "Javed Akhtar", "Prasoon Joshi", "Irshad Kamil"] },
      { label: "Instruments", members: ["Harmonium", "Dholak", "Sarangi", "Shehnai"] },
    ],
  },
  {
    groups: [
      { label: "Qawwali & sufi", members: ["Kun Faya Kun", "Arziyan", "Khwaja Mere Khwaja", "Ya Ali"] },
      { label: "Item numbers", members: ["Munni Badnaam", "Sheila Ki Jawani", "Chikni Chameli", "Fevicol Se"] },
      { label: "Heartbreak", members: ["Tum Hi Ho", "Channa Mereya", "Agar Tum Saath Ho", "Judaai"] },
      { label: "Weddings", members: ["Bole Chudiyan", "Ainvayi Ainvayi", "London Thumakda", "Navrai Majhi"] },
    ],
  },
  {
    groups: [
      { label: "Rahman scores", members: ["Rockstar", "Delhi-6", "Jodhaa Akbar", "Highway"] },
      { label: "Pritam scores", members: ["Jab We Met", "Barfi!", "Yeh Jawaani Hai Deewani", "Ae Dil Hai Mushkil"] },
      { label: "Vishal Bhardwaj scores", members: ["Omkara", "Kaminey", "Haider", "Maqbool"] },
      { label: "Amit Trivedi scores", members: ["Dev.D", "Udaan", "Queen", "Lootera"] },
    ],
  },
  {
    groups: [
      { label: "Kishore Kumar", members: ["Mere Sapno Ki Rani", "Roop Tera Mastana", "Yeh Shaam Mastani", "Pal Pal Dil Ke Paas"] },
      { label: "Lata Mangeshkar", members: ["Lag Ja Gale", "Ajeeb Dastan Hai Yeh", "Aaja Re Pardesi", "Luka Chuppi"] },
      { label: "Arijit Singh", members: ["Raabta", "Ilahi", "Ae Dil Hai Mushkil", "Zaalima"] },
      { label: "Shreya Ghoshal", members: ["Bairi Piya", "Dola Re Dola", "Barso Re", "Ghoomar"] },
    ],
  },
  {
    groups: [
      { label: "Slumdog Millionaire at the Oscars", members: ["A. R. Rahman", "Gulzar", "Resul Pookutty", "Jai Ho"] },
      { label: "From a Bhansali film", members: ["Deewani Mastani", "Nagada Sang Dhol", "Albela Sajan", "Ang Laga De"] },
      { label: "Composing pairs", members: ["Ajay–Atul", "Salim–Sulaiman", "Sachin–Jigar", "Jatin–Lalit"] },
      { label: "Song forms", members: ["Qawwali", "Ghazal", "Thumri", "Mujra"] },
    ],
  },
  {
    groups: [
      { label: "Composers of the golden age", members: ["S. D. Burman", "Naushad", "Madan Mohan", "Shankar–Jaikishan"] },
      { label: "The 1990s sound", members: ["Nadeem–Shravan", "Anu Malik", "Jatin–Lalit", "Uttam Singh"] },
      { label: "Rock in the playback booth", members: ["Sadda Haq", "Socha Hai", "Bhaag DK Bose", "Sinbad The Sailor"] },
      { label: "Sung by the actor", members: ["Farhan Akhtar", "Ranveer Singh", "Kishore Kumar", "Amitabh Bachchan"] },
    ],
  },
  {
    groups: [
      { label: "Parts of a song", members: ["Mukhda", "Antara", "Chorus", "Alaap"] },
      { label: "Drums", members: ["Tabla", "Dholak", "Dhol", "Pakhawaj"] },
      { label: "Strings", members: ["Sitar", "Sarangi", "Santoor", "Veena"] },
      { label: "Pakistani voices in Hindi film", members: ["Atif Aslam", "Rahat Fateh Ali Khan", "Shafqat Amanat Ali", "Adnan Sami"] },
    ],
  },
  {
    groups: [
      { label: "Gangs of Wasseypur", members: ["Womaniya", "Taar Bijli", "Sneha Khanwalkar", "Dhanbad"] },
      { label: "Dev.D", members: ["Emotional Atyachaar", "Pardesi", "Amit Trivedi", "Abhay Deol"] },
      { label: "Gully Boy", members: ["Apna Time Aayega", "Mere Gully Mein", "Divine", "Dharavi"] },
      { label: "Rock On!!", members: ["Socha Hai", "Magik", "Farhan Akhtar", "Shankar–Ehsaan–Loy"] },
    ],
  },
  {
    groups: [
      { label: "Aashiqui 2", members: ["Tum Hi Ho", "Sun Raha Hai", "Mithoon", "Ankit Tiwari"] },
      { label: "Lagaan", members: ["Ghanan Ghanan", "O Paalanhaare", "Chale Chalo", "Javed Akhtar"] },
      { label: "Rang De Basanti", members: ["Roobaroo", "Khalbali", "Khoon Chala", "Prasoon Joshi"] },
      { label: "Devdas", members: ["Dola Re Dola", "Bairi Piya", "Kaahe Chhed Mohe", "Ismail Darbar"] },
    ],
  },
  {
    groups: [
      { label: "Devotional", members: ["O Paalanhaare", "Deva Shree Ganesha", "Bhar Do Jholi Meri", "Piya Haji Ali"] },
      { label: "Patriotic", members: ["Maa Tujhhe Salaam", "Chak De India", "Teri Mitti", "Ae Watan"] },
      { label: "The dancefloor", members: ["Dard-E-Disco", "Desi Girl", "Dus Bahane", "Aankh Marey"] },
      { label: "Monsoon", members: ["Barso Re", "Ghanan Ghanan", "Rimjhim Gire Sawan", "Bhaage Re Mann"] },
    ],
  },
];
