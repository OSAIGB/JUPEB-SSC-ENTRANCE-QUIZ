
import type { Question } from './types';

export const QUIZ_DURATION_MINUTES = 30;

export const questions: Question[] = [
  // English
  {
    id: 1,
    subject: "English",
    question: "Primitive man preserved fire because",
    options: [
      "he had used it for illumination during his travel",
      "his methods of making fire was laborious",
      "he wanted to discover how to make a lamp.",
      "he wanted to develop the torch"
    ],
    correctAnswer: "his methods of making fire was laborious",
  },
  {
    id: 2,
    subject: "English",
    question: "Nigerian Airways is trying to improve its foreign and............services",
    options: ["frontiers", "interior", "native", "domestic"],
    correctAnswer: "domestic",
  },
  {
    id: 3,
    subject: "English",
    question: "The new Inspector of Police decided that culprits should be **brought to book**",
    options: [
      "should have their names recorded in a book",
      "should be made to answer for their conduct",
      "should be booked",
      "should be brought before him to show whether they could read or not"
    ],
    correctAnswer: "should be made to answer for their conduct",
  },
  {
    id: 4,
    subject: "English",
    question: "Johnson is a stubborn man: he will never............his words",
    options: ["chew", "spit", "eat", "bite"],
    correctAnswer: "eat",
  },
  {
    id: 5,
    subject: "English",
    question: "Whenever he discussed modern philosophy with them, he did so with his **tongue in his cheek**. This means that",
    options: [
      "spoke in a funny way",
      "did not express his true feelings",
      "spoke in such a way that nobody could understand",
      "spoke in a pompous way."
    ],
    correctAnswer: "did not express his true feelings",
  },
  // Mathematics
  {
    id: 6,
    subject: "Mathematics",
    question: "Simplify 2 + 4 1/8 x 1 1/4 – 8/11 + 4 2/11",
    options: ["6 123/416", "5 223/416", "4 103/416", "2 1/123"],
    correctAnswer: "6 123/416",
  },
  {
    id: 7,
    subject: "Mathematics",
    question: "Solve the following equation (0.25)x-1 = 16",
    options: ["2", "1", "-3", "-1"],
    correctAnswer: "-1",
  },
  {
    id: 8,
    subject: "Mathematics",
    question: "Calculate the amount if N450 is invested for 1 1/2 years at 8% simple interest per annum",
    options: ["N504", "N514", "N486", "N454"],
    correctAnswer: "N504",
  },
  {
    id: 9,
    subject: "Mathematics",
    question: "The number of goals scored by a school team in 10 handball matches is as follows: 3, 5, 7, 7, 8, 8, 8, 11, 11, 12. Find the probability that in a match the school will score at most 8 goals.",
    options: ["7/10", "3/10", "2/8", "1/10"],
    correctAnswer: "7/10",
  },
  {
    id: 10,
    subject: "Mathematics",
    question: "P,Q,R share N680 so that for every N1 that R gets Q gets N2 and for every N3 that Q gets, P gets N4. How much does Q get?",
    options: ["N200", "N220", "N240", "N320"],
    correctAnswer: "N240",
  },
  // Economics
  {
    id: 11,
    subject: "Economics",
    question: "Economics is called a social science because it is",
    options: [
      "A branch of social studies",
      "A study of the ways man devices to study his unlimited wants for limited resources",
      "A dismal science in the Malthusian sense",
      "The study of human wants by means of scientific methods and observation"
    ],
    correctAnswer: "A study of the ways man devices to study his unlimited wants for limited resources",
  },
  {
    id: 12,
    subject: "Economics",
    question: "**Opportunity cost** is the term which describes",
    options: [
      "The initial cost of setting up a business",
      "The cost of one product in terms of the forgone production of others",
      "Monetary equivalent of the utility of a commodity",
      "Monetary inequivalent of the utility of a commodity."
    ],
    correctAnswer: "The cost of one product in terms of the forgone production of others",
  },
  {
    id: 13,
    subject: "Economics",
    question: "Production can be defined as :",
    options: [
      "The creation of something",
      "The rendering of services by professionals",
      "The manufacturing goods",
      "the creation of utility"
    ],
    correctAnswer: "the creation of utility",
  },
  {
    id: 14,
    subject: "Economics",
    question: "The term “demand for money” means",
    options: [
      "Willingness of people to hold money",
      "Desire to borrow money from people",
      "Desire of an individual to invest all his money in projects",
      "Willingness of people to keep all the resources in assets."
    ],
    correctAnswer: "Willingness of people to hold money",
  },
  {
    id: 15,
    subject: "Economics",
    question: "The demand for a factor of production is a",
    options: ["Derive demand", "Composite demand", "Competitive demand", "Joint demand"],
    correctAnswer: "Derive demand",
  },
  {
    id: 16,
    subject: "Economics",
    question: "Economic growth specifically refers to",
    options: [
      "Increase in the population of a country",
      "Increase in the mineral oil of the country",
      "Sustained increase in the output of goods and services",
      "Growth in the economic sector"
    ],
    correctAnswer: "Sustained increase in the output of goods and services",
  },
  {
    id: 17,
    subject: "Economics",
    question: "The type of inflation caused by an excessive increase in the demand of goods in relation to their supply is called .......................",
    options: ["galloping inflation", "cost-pull inflation", "demand-pull inflation", "imported inflation"],
    correctAnswer: "demand-pull inflation",
  },
  {
    id: 18,
    subject: "Economics",
    question: "What is the **circular flow of income**?",
    options: [
      "It is the flow of income in a circle",
      "It is the flow of payments from domestic households to domestic firms and from domestic firms to households.",
      "It is a flow of income between households and business firms.",
      "It is the flow of payments from goods to households to firms."
    ],
    correctAnswer: "It is the flow of payments from domestic households to domestic firms and from domestic firms to households.",
  },
  {
    id: 19,
    subject: "Economics",
    question: "An **inferior good** is one",
    options: [
      "Whose quality is low",
      "Which is consumed by the poor",
      "Whose demand rises as income fall",
      "Whose demand rises as inferiority"
    ],
    correctAnswer: "Whose demand rises as income fall",
  },
  {
    id: 20,
    subject: "Economics",
    question: "**Monopolistic competition** is a market structure",
    options: [
      "characterized by features both of monopoly and perfect competition",
      "characterized by long-running abnormal profits",
      "having features of monopoly but not perfect competition",
      "having features of perfect competition but not monopoly"
    ],
    correctAnswer: "characterized by features both of monopoly and perfect competition",
  },
  // Government
  {
    id: 21,
    subject: "Government",
    question: "Which of the following cannot exist without the element of **sovereignty**?",
    options: ["State", "Government", "Nation", "Society"],
    correctAnswer: "State",
  },
  {
    id: 22,
    subject: "Government",
    question: "Which of the following is a function of the **legislature**?",
    options: ["Budgeting", "Appointment of top officials", "Amending the constitution", "Power of pardon"],
    correctAnswer: "Amending the constitution",
  },
  {
    id: 23,
    subject: "Government",
    question: "The political institution of \"Council of State\" was for the first time created by",
    options: [
      "General Abdulsalami Abubakar",
      "General Murtala Mohammed",
      "General Yakubu Gowon",
      "General Mohammadu Buhari"
    ],
    correctAnswer: "General Murtala Mohammed",
  },
  {
    id: 24,
    subject: "Government",
    question: "Which of the following is a merit that is associated only with **two party system**?",
    options: [
      "Political education of the people",
      "Existence of strong and formidable opposition party",
      "Provision of strong political ideology to the nation",
      "Increased political participation by the masses"
    ],
    correctAnswer: "Existence of strong and formidable opposition party",
  },
  {
    id: 25,
    subject: "Government",
    question: "**Orthodox monarchical system** is practiced in",
    options: ["Nigeria", "Kuwait", "Iran", "England"],
    correctAnswer: "Kuwait",
  },
  {
    id: 26,
    subject: "Government",
    question: "In a democratic system of government, the legislature makes law whilst the judiciary -----",
    options: ["implements the law", "interprets the law", "delegates the law", "abrogates the law"],
    correctAnswer: "interprets the law",
  },
  {
    id: 27,
    subject: "Government",
    question: "The principle of **separation of powers** enables each arm of governments to",
    options: [
      "Carry out its constitutional functions",
      "Probe one another",
      "Moderate the scope of the constitution",
      "Overlap the function of the other"
    ],
    correctAnswer: "Carry out its constitutional functions",
  },
  {
    id: 28,
    subject: "Government",
    question: "The electorate can remove an elected official by an act of",
    options: ["Consensus", "Plebiscite", "Recall", "Impeachment"],
    correctAnswer: "Recall",
  },
  {
    id: 29,
    subject: "Government",
    question: "According to the **Land Use Decree of 1978**, the ownership of Land in Nigeria was vested in the",
    options: ["State government", "Federal government", "Local Chiefs", "Local government"],
    correctAnswer: "State government",
  },
  {
    id: 30,
    subject: "Government",
    question: "The major problem of **ECOWAS** is lack of :",
    options: [
      "ideological homogeneity",
      "a common currency",
      "commitment by members",
      "a common custom union"
    ],
    correctAnswer: "commitment by members",
  },
];
