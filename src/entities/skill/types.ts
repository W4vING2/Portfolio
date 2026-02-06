export type Skill = {
  name: string;
  level: number;
  iconUrl: string;
};

export type SkillCategory = {
  title: string;
  description: string;
  skills: Skill[];
};
