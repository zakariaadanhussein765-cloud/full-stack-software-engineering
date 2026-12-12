interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Zakaria Farah",
  location: "Kenya",
  goals: [
    "become a professional full-stack software engineer",
    "master TypeScript, JavaScript, and web development",
    "build useful and innovative software applications",
    "collaborate with other developers and contribute to open-source projects"
  ],
  githubUrl: "https://github.com/zakariaadanhussein765-cloud"
};

function introduce(member: CohortMember): string {
  const goals = member.goals.join(", ");
  const github = member.githubUrl
    ? `; my GitHub profile is ${member.githubUrl}`
    : "";

  return `I am ${member.name} from ${member.location}, and my goals are to ${goals}${github}.`;
}

console.log(introduce(member));
// Week 0: My first TypeScript cohort introduction.
