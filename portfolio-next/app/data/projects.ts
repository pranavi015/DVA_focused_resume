export type Project = {
  id: string;
  category: "excel" | "tableau" | "python" | "looker";
  title: string;
  image: string;
  link: string;
  description: string;
  tags: string[];
  caseStudy: {
    problem: string;
    dataset: string;
    cleaning?: string[];
    analysis: string | string[];
    insights: string;
    recommendations: string;
  };
};

export const projects: Project[] = [
  {
    id: "la-crime-trend-analysis",
    category: "excel",
    title: "LA-Crime-Trend-Analysis",
    image: "/sheet_project.png",
    link: "https://docs.google.com/spreadsheets/d/16M1RjcCEKq5YiyMkyH-rGxttXs5jKLU536N0zey8K9Y/edit?usp=sharing",
    description: "Comprehensive analysis of Los Angeles crime data to identify seasonal trends and high-risk zones using advanced Google Sheets formulas and pivot tables.",
    tags: ["data-cleaning", "pivot-tables", "analysis"],
    caseStudy: {
      problem: "Law enforcement and city planners need actionable insights into crime patterns to allocate resources effectively and improve public safety.",
      dataset: "Multi-year LAPD crime records containing incident types, geographic coordinates, timestamps, and demographic data.",
      cleaning: [
        "Utilized VLOOKUP and INDEX/MATCH to standardize neighborhood names across different precincts.",
        "Used text parsing functions (SPLIT, LEFT, RIGHT) to extract hour and day-of-week variables from raw timestamp strings.",
        "Handled missing or anomalous data entries using IFERROR and conditional logic."
      ],
      analysis: "Developed dynamic pivot tables to track year-over-year changes and visualize crime distribution by neighborhood and time of day.",
      insights: "Identified specific time windows (e.g., 10 PM - 2 AM on weekends) and specific neighborhoods with statistically significant, recurring spikes in property and vehicle-related crimes.",
      recommendations: "Reallocate patrol units and increase street lighting during peak hours in the top 3 high-risk zones to deter crime proactively and optimize shift scheduling."
    }
  },
  {
    id: "healthcare-readmission-intelligence",
    category: "tableau",
    title: "Healthcare-Readmission-Intelligence",
    image: "/board_project.png",
    link: "https://public.tableau.com/views/Healthcare_Patient_Readmission_Intelligence/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    description: "Interactive Tableau dashboard tracking 30-day patient readmission rates and identifying key clinical risk factors.",
    tags: ["tableau", "dashboard", "healthcare"],
    caseStudy: {
      problem: "Hospitals face substantial financial penalties and quality-of-care issues due to unexpectedly high 30-day patient readmission rates.",
      dataset: "De-identified patient records encompassing admission diagnoses, length of stay, demographic factors, comorbidities, and subsequent readmission status.",
      analysis: [
        "Created an interactive dashboard using Tableau to track readmission KPIs.",
        "Utilized advanced Level of Detail (LOD) expressions to calculate readmission rates dynamically across different patient cohorts.",
        "Implemented parameter-driven views to allow users to filter by age group, primary diagnosis, and facility location."
      ],
      insights: "Uncovered a strong correlation between specific initial diagnoses (primarily congestive heart failure and pneumonia) and significantly elevated 30-day readmission risks, particularly among the 65+ demographic.",
      recommendations: "Implement specialized, proactive post-discharge follow-up protocols (e.g., telehealth check-ins within 72 hours) specifically for the high-risk cohorts identified, aiming to reduce readmissions by 15%."
    }
  }
];
