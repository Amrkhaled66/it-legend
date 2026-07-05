import { LeaderBoardStudent, StudentLevel } from "../interfaces/ILeaderBoard";

const defaultStudents: LeaderBoardStudent[] = [
  { id: 1, name: "Ahmed Mohamed", progress: 98, level: "excellent" },
  { id: 2, name: "Omar Ali", progress: 92, level: "excellent" },
  { id: 3, name: "Mariam Hassan", progress: 88, level: "good" },
];

const motivationalMessages: Record<StudentLevel, string[]> = {
  excellent: [
    "عظيم يا صديقي، أدائك في الكورس ده أفضل من 85% من باقي الطلبة، كمل بنفس التركيز ده وعايزين نشوفك فوق في الليدر بورد",
  ],
  good: [
    "أدائك كويس جدًا، بس لسه قدامك فرصة تطلع أعلى. راجع الدروس اللي فاتت وحل شوية أسئلة زيادة وهتفرق معاك جدًا 🔥",
  ],
  normal: [
    "أنت ماشي، بس محتاج تزود مجهودك شوية. حاول تلتزم كل يوم بجزء بسيط، لأن التراكم هو اللي بيعمل الفرق في الآخر 👌",
  ],
  needsWork: [
    "لازم تصحصح شوية، مستواك محتاج متابعة أقوى. ابدأ من النهارده، خلص الدرس اللي عليك وحل الأسئلة، ومتسيبش نفسك تتأخر ⚡",
  ],
};
export { motivationalMessages, defaultStudents };