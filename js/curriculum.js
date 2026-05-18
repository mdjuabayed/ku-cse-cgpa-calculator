

const curriculum = {

  "1-1": {
    label: "First Year — Term 1",
    minCredits: 18.50,
    courses: [
      { code: "CSE 1100", name: "Computer Fundamentals Laboratory",  credit: 1.00, type: "Lab",    status: "Core" },
      { code: "CSE 1101", name: "Structured Programming",            credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 1102", name: "Structured Programming Laboratory", credit: 1.50, type: "Lab",    status: "Core" },
      { code: "CSE 1103", name: "Discrete Mathematics",              credit: 3.00, type: "Theory", status: "Core" },
      { code: "Math 1151",name: "Calculus",                          credit: 3.00, type: "Theory", status: "Core" },
      { code: "Phy 1151", name: "Physics",                           credit: 3.00, type: "Theory", status: "Core" },
      { code: "Phy 1152", name: "Physics Laboratory",                credit: 1.00, type: "Lab",    status: "Core" },
      { code: "Eng 1151", name: "English",                           credit: 2.00, type: "Theory", status: "Core" },
      { code: "Eng 1152", name: "English Skills Laboratory",         credit: 1.00, type: "Lab",    status: "Core" },
    ]
  },

  "1-2": {
    label: "First Year — Term 2",
    minCredits: 20.50,
    courses: [
      { code: "CSE 1200", name: "Structured Programming Project",           credit: 1.00, type: "Lab",    status: "Core" },
      { code: "CSE 1201", name: "Object Oriented Programming",              credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 1202", name: "OOP Laboratory",                           credit: 1.50, type: "Lab",    status: "Core" },
      { code: "ECE 1251", name: "Electrical Circuits",                      credit: 3.00, type: "Theory", status: "Core" },
      { code: "ECE 1252", name: "Electrical Circuits Laboratory",           credit: 1.00, type: "Lab",    status: "Core" },
      { code: "ME 1251",  name: "Mechanics and Heat Engineering",           credit: 2.00, type: "Theory", status: "Core" },
      { code: "ME 1252",  name: "Engineering Drawing and CAD Project",      credit: 1.00, type: "Lab",    status: "Core" },
      { code: "Math 1251",name: "Coordinate Geometry and Linear Algebra",   credit: 3.00, type: "Theory", status: "Core" },
      { code: "Chem 1251",name: "Chemistry",                                credit: 3.00, type: "Theory", status: "Core" },
      { code: "Econ 1251",name: "Economics for Engineers",                  credit: 2.00, type: "Theory", status: "Core" },
    ]
  },

  "2-1": {
    label: "Second Year — Term 1",
    minCredits: 21.50,
    courses: [
      { code: "CSE 2100", name: "Advanced Programming Laboratory",               credit: 1.50, type: "Lab",    status: "Core" },
      { code: "CSE 2101", name: "Data Structures",                               credit: 2.00, type: "Theory", status: "Core" },
      { code: "CSE 2102", name: "Data Structures Laboratory",                    credit: 1.50, type: "Lab",    status: "Core" },
      { code: "CSE 2103", name: "Numerical Methods for Engineers",               credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 2104", name: "Numerical Methods for Engineers Laboratory",    credit: 1.50, type: "Lab",    status: "Core" },
      { code: "CSE 2105", name: "Digital Logic Design",                          credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 2106", name: "Digital Logic Design Laboratory",               credit: 1.50, type: "Lab",    status: "Core" },
      { code: "ECE 2151", name: "Electronic Devices and Circuits",               credit: 3.00, type: "Theory", status: "Core" },
      { code: "ECE 2152", name: "Electronic Devices and Circuits Laboratory",    credit: 1.00, type: "Lab",    status: "Core" },
      { code: "Math 2151",name: "Differential Equations",                        credit: 3.00, type: "Theory", status: "Core" },
    ]
  },

  "2-2": {
    label: "Second Year — Term 2",
    minCredits: 18.00,
    courses: [
      { code: "CSE 2201", name: "Algorithms",                                              credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 2202", name: "Algorithms Laboratory",                                   credit: 1.50, type: "Lab",    status: "Core" },
      { code: "CSE 2203", name: "Computer Architecture",                                   credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 2204", name: "Computer Architecture & Assembly Language Lab/Project",   credit: 1.00, type: "Lab",    status: "Core" },
      { code: "CSE 2205", name: "Database Systems",                                        credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 2206", name: "Database Systems Project/Fieldwork",                      credit: 1.50, type: "Lab",    status: "Core" },
      { code: "ECE 2251", name: "Digital Electronics",                                     credit: 2.00, type: "Theory", status: "Core" },
      { code: "Math 2251",name: "Vector Analysis, Complex Variable & Mathematical Methods",credit: 3.00, type: "Theory", status: "Core" },
    ]
  },

  "3-1": {
    label: "Third Year — Term 1",
    minCredits: 21.50,
    courses: [
      { code: "CSE 3101", name: "Data Communication and Computer Networks",             credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 3102", name: "Data Communication & Networks Lab/Fieldwork",          credit: 1.00, type: "Lab",    status: "Core" },
      { code: "CSE 3103", name: "Software Engineering and Information Systems",         credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 3104", name: "Software Engineering & IS Project/Fieldwork",          credit: 1.50, type: "Lab",    status: "Core" },
      { code: "CSE 3105", name: "Microprocessors and Microcontrollers",                 credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 3106", name: "Microprocessors & Microcontrollers Lab/Project",       credit: 1.00, type: "Lab",    status: "Core" },
      { code: "CSE 3107", name: "Operating System and Systems Programming",             credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 3108", name: "Operating System & Systems Programming Lab/Project",   credit: 1.00, type: "Lab",    status: "Core" },
      { code: "Stat 3151",name: "Statistics for Engineers",                             credit: 3.00, type: "Theory", status: "Core" },
      { code: "BA 3151",  name: "Industrial Management",                                credit: 2.00, type: "Theory", status: "Core" },
    ]
  },

  "3-2": {
    label: "Third Year — Term 2",
    minCredits: 19.00,
    note: "Choose ONE Option I pair: (a) Simulation & Modeling, (b) Neural Networks & Fuzzy Systems, (c) Digital Image Processing, or (d) Computer Peripherals & Interfacing. Each pair = 4.00 credits.",
    courses: [
      // Core
      { code: "CSE 3201", name: "Artificial Intelligence",                          credit: 3.00, type: "Theory", status: "Core" },
      { code: "CSE 3202", name: "AI Laboratory/Project/Fieldwork",                  credit: 1.00, type: "Lab",    status: "Core" },
      { code: "CSE 3204", name: "Technical Writing and Presentation",               credit: 1.00, type: "Lab",    status: "Core" },
      { code: "ECE 3251", name: "Electrical Drives and Instrumentation",            credit: 3.00, type: "Theory", status: "Core" },
      { code: "ECE 3252", name: "Electrical Drives and Instrumentation Laboratory", credit: 1.00, type: "Lab",    status: "Core" },
      { code: "BA 3251",  name: "Accounting",                                       credit: 2.00, type: "Theory", status: "Core" },
      { code: "Law 3251", name: "Cyber and Intellectual Property Law",              credit: 2.00, type: "Theory", status: "Core" },
      { code: "Psy 3251", name: "Engineering Ethics and Environment Protection",    credit: 2.00, type: "Theory", status: "Core" },
      // Option I-a
      { code: "CSE 3221", name: "Simulation and Modeling (Option I-a)",            credit: 3.00, type: "Theory", status: "Optional", optionGroup: "I" },
      { code: "CSE 3222", name: "Simulation and Modeling Lab (Option I-a)",        credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "I" },
      // Option I-b
      { code: "CSE 3223", name: "Neural Networks & Fuzzy Systems (Option I-b)",    credit: 3.00, type: "Theory", status: "Optional", optionGroup: "I" },
      { code: "CSE 3224", name: "Neural Networks & Fuzzy Systems Lab (Option I-b)",credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "I" },
      // Option I-c
      { code: "CSE 3225", name: "Digital Image Processing (Option I-c)",           credit: 3.00, type: "Theory", status: "Optional", optionGroup: "I" },
      { code: "CSE 3226", name: "Digital Image Processing Lab (Option I-c)",       credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "I" },
      // Option I-d
      { code: "CSE 3227", name: "Computer Peripherals & Interfacing (Option I-d)", credit: 3.00, type: "Theory", status: "Optional", optionGroup: "I" },
      { code: "CSE 3228", name: "Computer Peripherals & Interfacing Lab (I-d)",    credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "I" },
    ]
  },

  "4-1": {
    label: "Fourth Year — Term 1",
    minCredits: 17.00,
    note: "Choose ONE Option II course (3.00 credits). Option III is a non-credit activity.",
    courses: [
      // Core
      { code: "CSE 4100", name: "Thesis Proposal",                          credit: 2.00, type: "Project", status: "Core" },
      { code: "CSE 4103", name: "Compiler Design",                          credit: 3.00, type: "Theory",  status: "Core" },
      { code: "CSE 4104", name: "Compiler Design Laboratory/Project",       credit: 1.00, type: "Lab",     status: "Core" },
      { code: "CSE 4105", name: "Computer Graphics",                        credit: 3.00, type: "Theory",  status: "Core" },
      { code: "CSE 4106", name: "Computer Graphics Laboratory/Project",     credit: 1.00, type: "Lab",     status: "Core" },
      { code: "CSE 4107", name: "Information Security",                     credit: 3.00, type: "Theory",  status: "Core" },
      { code: "CSE 4108", name: "Information Security Laboratory/Project",  credit: 1.00, type: "Lab",     status: "Core" },
      // Additional optional
      { code: "CSE 4109", name: "Mathematical Analysis for Computer Science",credit: 2.00, type: "Theory", status: "Optional", optionGroup: "extra" },
      // Option II — choose ONE
      { code: "CSE 4121", name: "Parallel and Distributed Processing (Option II)",  credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "CSE 4123", name: "Machine Learning (Option II)",                      credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "CSE 4125", name: "Human Computer Interaction (Option II)",            credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "CSE 4127", name: "Distributed Database System (Option II)",           credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "CSE 4129", name: "Graph Theory (Option II)",                          credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "CSE 4131", name: "Theory of Computation (Option II)",                 credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "CSE 4133", name: "Computational Geometry (Option II)",                credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "ECE 4151", name: "VLSI Design and Testability (Option II)",           credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
      { code: "ECE 4153", name: "Wireless and Optical Networks (Option II)",         credit: 3.00, type: "Theory", status: "Optional", optionGroup: "II" },
    ]
  },

  "4-2": {
    label: "Fourth Year — Term 2",
    minCredits: 19.50,
    note: "Choose ONE Option IV pair + ONE Option V pair (4.00 credits each) + ONE Option VI theory course (3.00 credits). Check the ones you are taking.",
    courses: [
      // Core
      { code: "CSE 4200", name: "Thesis",                                         credit: 4.00, type: "Project", status: "Core" },
      { code: "CSE 4202", name: "Web Programming & Mobile App Dev Project",       credit: 1.50, type: "Lab",     status: "Core" },
      { code: "CSE 4204", name: "Viva-Voce",                                      credit: 1.00, type: "Exam",    status: "Core" },
      { code: "BA 4251",  name: "Business Entrepreneurship",                      credit: 2.00, type: "Theory",  status: "Core" },
      // Option IV/V pairs — choose TWO pairs total
      { code: "CSE 4221", name: "Pattern Recognition (Option IV/V)",              credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4222", name: "Pattern Recognition Lab (Option IV/V)",          credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4223", name: "Data Mining (Option IV/V)",                      credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4224", name: "Data Mining Lab (Option IV/V)",                  credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4225", name: "Digital System Design (Option IV/V)",            credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4226", name: "Digital System Design Lab (Option IV/V)",        credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4227", name: "Client Server Technology (Option IV/V)",         credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4228", name: "Client Server Technology Lab (Option IV/V)",     credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4229", name: "Computer Animation & Virtual Reality (IV/V)",    credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4230", name: "Computer Animation & VR Lab (Option IV/V)",      credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4231", name: "Real-Time Embedded Systems (Option IV/V)",       credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4232", name: "Real-Time Embedded Systems Lab (Option IV/V)",   credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4233", name: "Robotics (Option IV/V)",                         credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "CSE 4234", name: "Robotics Lab (Option IV/V)",                     credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      { code: "ECE 4251", name: "Digital Signal Processing (Option IV/V)",        credit: 3.00, type: "Theory", status: "Optional", optionGroup: "IV-V" },
      { code: "ECE 4252", name: "Digital Signal Processing Lab (Option IV/V)",    credit: 1.00, type: "Lab",    status: "Optional", optionGroup: "IV-V" },
      // Option VI — choose ONE
      { code: "CSE 4235", name: "Knowledge Engineering (Option VI)",              credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4237", name: "Cloud Computing (Option VI)",                    credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4239", name: "Computer Vision (Option VI)",                    credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4241", name: "E-Commerce (Option VI)",                         credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4243", name: "Decision Support System (Option VI)",            credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4245", name: "Multimedia (Option VI)",                         credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4247", name: "High Performance Computing (Option VI)",         credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
      { code: "CSE 4249", name: "Natural Language Processing (Option VI)",        credit: 3.00, type: "Theory", status: "Optional", optionGroup: "VI" },
    ]
  }

};