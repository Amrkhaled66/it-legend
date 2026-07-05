import { ICourseDetails } from "../interfaces/ICourseDetails";

const courseDetails: ICourseDetails = {
  name: "Starting SEO as your Home",
  previewUrl: "https://www.w3schools.com/html/mov_bbb.mp4",

  materials: {
    duration: 3,
    lessons: 8,
    enrolled: 65,
    language: "English",

    rating: 4.8,
    reviewsCount: 125,
    quizzesCount: 4,
    certificatesCount: 1,
  },

  comments: [
    {
      studentName: "Amr Khaled",
      date: "Oct 10, 2021",
      imageUrl: "https://randomuser.me/api/portraits/men/20.jpg",
      comment:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      studentName: "Ali Shain",
      date: "Oct 15, 2021",
      imageUrl: "https://randomuser.me/api/portraits/men/21.jpg",
      comment:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      studentName: "Zatar",
      date: "Oct 19, 2021",
      imageUrl: "https://randomuser.me/api/portraits/men/22.jpg",
      comment:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ],

  weeks: [
    {
      id: 1,
      title: "Week 1-4",
      isLocked: false,
      elements: [
        {
          id: 1,
          title: "Introduction",
          type: "video",
          url: "/courses/starting-seo/introduction",
          duration: 10,
          isLocked: true,
        },
        {
          id: 2,
          title: "Course Overview",
          type: "video",
          url: "/courses/starting-seo/course-overview",
          duration: 15,
          isLocked: true,
        },
        {
          id: 3,
          title: "Course Overview",
          type: "quiz",
          url: "/courses/starting-seo/course-overview-quiz",
          duration: 10,
          isLocked: true,
          quizInfo: {
            questions: 3,
            minutes: 10,
          }
        },
        {
          id: 4,
          title: "Course Exercise / Reference Files",
          type: "pdf",
          url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
          isLocked: false,
        },
        {
          id: 5,
          title: "Code Editor Installation (Optional if you have one)",
          type: "video",
          url: "/courses/starting-seo/code-editor-installation",
          duration: 20,
          isLocked: true,
        },
        {
          id: 6,
          title: "Embedding PHP in HTML",
          type: "video",
          url: "/courses/starting-seo/embedding-php-in-html",
          duration: 25,
          isLocked: true,
        },
      ],
    },
    {
      id: 2,
      title: "Week 5-8",
      isLocked: true,
      elements: [
        {
          id: 7,
          title: "Defining Functions",
          type: "video",
          url: "/courses/starting-seo/defining-functions",
          duration: 18,
          isLocked: true,
        },
        {
          id: 8,
          title: "Function Parameters",
          type: "video",
          url: "/courses/starting-seo/function-parameters",
          duration: 22,
          isLocked: true,
        },
        {
          id: 9,
          title: "Return Values From Functions",
          type: "quiz",
          url: "/courses/starting-seo/return-values-from-functions-quiz",
          duration: 35,
          isLocked: true,
        },
        {
          id: 10,
          title: "Global Variable and Scope",
          type: "video",
          url: "/courses/starting-seo/global-variable-and-scope",
          duration: 30,
          isLocked: true,
        },
        {
          id: 11,
          title: "Newer Way of creating a Constants",
          type: "video",
          url: "/courses/starting-seo/newer-way-of-creating-a-constants",
          duration: 25,
          isLocked: true,
        },
        {
          id: 12,
          title: "Constants",
          type: "pdf",
          url: "/pdfs/constants.pdf",
          isLocked: true,
        },
      ],
    },
    {
      id: 3,
      title: "Week 5-8",
      isLocked: true,
      elements: [
        {
          id: 13,
          title: "Defining Functions",
          type: "video",
          url: "/courses/starting-seo/defining-functions-2",
          duration: 18,
          isLocked: true,
        },
        {
          id: 14,
          title: "Function Parameters",
          type: "video",
          url: "/courses/starting-seo/function-parameters-2",
          duration: 22,
          isLocked: true,
        },
        {
          id: 15,
          title: "Return Values From Functions",
          type: "quiz",
          url: "/courses/starting-seo/return-values-from-functions-quiz-2",
          duration: 35,
          isLocked: true,
        },
        {
          id: 16,
          title: "Global Variable and Scope",
          type: "video",
          url: "/courses/starting-seo/global-variable-and-scope-2",
          duration: 30,
          isLocked: true,
        },
        {
          id: 17,
          title: "Newer Way of creating a Constants",
          type: "video",
          url: "/courses/starting-seo/newer-way-of-creating-a-constants-2",
          duration: 25,
          isLocked: true,
        },
        {
          id: 18,
          title: "Constants",
          type: "pdf",
          url: "/pdfs/constants-2.pdf",
          isLocked: true,
        },
      ],
    },
  ],
  student: {
    id: 1,
    name: "Ali Shain",
    progress: 85,
    level: "excellent",

  }
};

export default courseDetails;