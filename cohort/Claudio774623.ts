interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Claudio Lopwanya Simon",
    location: "Turkana West, Kenya",
    goals: [
        "Become a professional full-stack software engineer",
        "Learn TypeScript and JavaScript",
        "Learn Python and database management",
        "Build useful software applications"
    ],
    githubUrl: "https://github.com/Claudio774623"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}. My GitHub profile is ${member.githubUrl}.`;
}

console.log(introduce(member));