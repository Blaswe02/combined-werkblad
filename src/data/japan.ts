export const ARTICLE = {
  title: "Japan's population falls three million in five years",
  date: "1st June 2026",
  paragraphs: [
    "The population of Japan has fallen by over three million in the past five years. This is the largest drop since records began in 1920. Japan's internal affairs ministry has released preliminary figures for its 2025 census. This demographic survey is conducted every five years.",
    "The latest one reveals that the number of residents in October 2025 was 123,049,524. This was a drop of 3,096,575 from the 2020 survey — a fall of 2.5 per cent. The census is the third in a row to show a decrease.",
    "Japan's Chief Cabinet Secretary said: \"It was confirmed again that the population decline is advancing even further.\" He vowed to promote \"comprehensive measures\" to address the downturn.",
    "The government attributed the decline to various factors. These included historically low birth rates. In 2025, there were around 706,000 births in Japan. This compared to around 2.5 million annual births during the postwar baby boom.",
    "Successive governments have introduced many measures to encourage couples to have babies. They have expanded child allowances, increased parental leave, and subsidized early years education. However, these have had little success.",
    "Japan is one of the world's oldest societies. The increasingly greying population is putting considerable strain on healthcare systems, pensions, and the labour force.",
  ],
  chatWords: [
    "population", "five years", "records", "demographic", "survey", "residents",
    "census", "decline", "government", "birth rates", "baby boom", "couples",
    "parental leave", "subsidies", "pension",
  ],
};

export const TRUE_FALSE = [
  { id: 1, text: "The drop in Japan's population is the biggest since records began.", isTrue: true,  explanation: "Correct! The article says this is 'the largest drop since records began in 1920.'", hint: "Paragraph 1, sentence 2." },
  { id: 2, text: "Japan conducts a demographic survey once a decade.", isTrue: false, explanation: "False. Japan holds a census every five years, not every ten.", hint: "Paragraph 1, last sentence: 'conducted every five years'." },
  { id: 3, text: "The decline in population was over three per cent.", isTrue: false, explanation: "False. The fall was 2.5%, not over three percent.", hint: "Paragraph 2: 'a fall of 2.5 per cent'." },
  { id: 4, text: "It is the fourth consecutive census that has shown a fall in population.", isTrue: false, explanation: "False. This is the third census in a row showing a decrease, not the fourth.", hint: "Paragraph 2: 'The census is the third in a row to show a decrease'." },
  { id: 5, text: "Japan is experiencing a fall in its birth rate it has not seen before.", isTrue: true,  explanation: "Correct! The article mentions 'historically low birth rates' — the lowest ever recorded.", hint: "Paragraph 4: 'historically low birth rates'." },
  { id: 6, text: "During the postwar baby boom, 2.5 million babies were born every year.", isTrue: true,  explanation: "Correct! The article states 'around 2.5 million annual births during the postwar baby boom'.", hint: "Paragraph 4, last two sentences." },
  { id: 7, text: "Japan has taken many successful measures to increase its population.", isTrue: false, explanation: "False. The article clearly says these measures 'have had little success'.", hint: "Paragraph 5, last sentence." },
  { id: 8, text: "Japan's ageing population has negative effects on the pension system.", isTrue: true,  explanation: "Correct! The article says the ageing population is putting 'considerable strain on... pensions'.", hint: "Paragraph 6." },
];

export const COMPREHENSION_QUESTIONS = [
  { id: 1, text: "When did Japan first start to keep population records?" },
  { id: 2, text: "How often does Japan conduct a population census?" },
  { id: 3, text: "What was the fall in population as a percentage?" },
  { id: 4, text: "How many censuses in a row now show a population fall?" },
  { id: 5, text: "What did the government promise to promote?" },
  { id: 6, text: "What did the government attribute the drop to?" },
  { id: 7, text: "How many babies were born in Japan in 2025?" },
  { id: 8, text: "What happened in the postwar years?" },
  { id: 9, text: "What has the government subsidized?" },
  { id: 10, text: "What is the ageing population straining besides pensions and healthcare?" },
];

export const DISCUSSION_QUESTIONS = [
  "Are there too many or too few people in your country?",
  "What problems come with shrinking populations?",
  "What measures can countries take to address shrinking populations?",
  "Why are birth rates so low in many countries?",
  "What can governments do to encourage couples to have babies?",
  "What are the problems of ageing societies?",
  "Should retirement ages increase to 80?",
  "What questions would you like to ask Japan's government?",
];

export const RANKING_ITEMS = [
  "Fewer babies",
  "High taxes",
  "Shop closures",
  "Nurse shortages",
  "Emptying villages",
  "Bus services stopping",
  "People living alone",
  "Fewer workers",
];
