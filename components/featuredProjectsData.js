// Edit this data to update project content. `mediaSrc`/`mediaType` are
// optional — leave them out to keep showing the placeholder box.
const featuredProjects = [
  {
    id: "rewana",
    tag: "Business Intelligence Dashboard",
    title: "REWANA — PT Telkom Infrastruktur Area 4",
    mediaLabel: "📊 Add screenshot or demo video",
    mediaSrc: "/rewana.png",
    mediaType: "image",
    brief:
      "An internal BI dashboard (KTI, KAL, and a merged Area view) my unit's leadership at PT Telkom Infrastruktur Area 4 Makassar uses to track revenue, deployment status, and target achievement across 10,000+ customer records — replacing a monthly recap that used to be compiled by hand in Excel.",
    analysis: [
      "Integrated data from two sources — Google Sheets (via Apps Script) and manual Excel uploads — into one consistent system",
      "Built cross-region merge logic: summing Segment/Product figures by exact name match, concatenating AM lists across regions",
      "Translated operational requirements from unit managers into concrete dashboard features (filters, views, alerts)",
      "Validated data consistency to catch mismatches before they reached leadership",
    ],
    result: [
      "99.5% production uptime on a Next.js + MySQL stack",
      "~40% reduction in manual monthly reporting work",
      "Feature updates shipped every few weeks based on stakeholder feedback",
    ],
    conclusion:
      "REWANA's core challenge wasn't the dashboard itself — it was turning two regions that had never been reconciled programmatically (KTI and KAL, each with its own sheets and structure) into one trustworthy source of truth. Before this, leadership only saw a combined number once a month, compiled by hand in Excel. Building the merge logic — matching Segment/Product by name, combining AM lists across regions — replaced that manual cycle with something that updates on its own, giving management real-time visibility into revenue and target achievement they'd never had before.",
    stack: ["Next.js", "React", "Express.js", "MySQL", "SQL"],
    link: null,
  },
  {
    id: "remote-work",
    reverse: true,
    tag: "Data Analysis · Power BI",
    title: "Remote Work Impact on Employee Mental Health",
    mediaLabel: "🧠 Add Power BI dashboard screenshot",
    mediaSrc: "/remote-impact.mp4",
    mediaType: "video",
    brief:
      "Final project for the Data Analyst program at Screenesia — analyzing how work location (onsite, hybrid, remote) relates to stress, social isolation, and job satisfaction across 7,000+ employee records.",
    analysis: [
      "Ran a full EDA pipeline in Python: cleaning, categorical mapping, correlation analysis",
      "Framed 5 business questions — from stress by work location to the link between physical activity, sleep, and mental health",
      "Built an interactive Power BI dashboard with 6 visualizations (radar charts, heatmaps)",
    ],
    result: [
      "Stress distribution was fairly even across remote, hybrid, and onsite groups",
      "Remote workers reported the highest satisfaction",
      "Onsite and hybrid workers showed higher social isolation — the opposite of what's usually assumed",
      'Only ~19% of employees rated company support as "high"',
    ],
    conclusion:
      "The isolation finding is the most useful one for HR decision-making: a \"return to office\" policy doesn't automatically fix social connection. It's a reminder to validate business assumptions against data rather than common sense alone.",
    stack: ["Python", "Pandas", "Power BI", "Seaborn"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/onenonlytw/The-Impact-of-Remote-Work-on-Employees-Mental-Health"
      }
    ]
  },
  {
    id: "bike-sharing",
    tag: "Data Analysis · Streamlit",
    title: "Bike Sharing Usage Pattern Analysis",
    mediaLabel: "🚲 Add Streamlit dashboard screenshot",
    mediaSrc: "/bike-sharing.png",
    mediaType: "image",
    brief:
      "End-to-end analysis of 17,000+ bike-sharing records to understand user behavior by time, season, and weather — packaged into an interactive Streamlit dashboard.",
    analysis: [
      "Cleaned and preprocessed the dataset for quality",
      "Ran time-series analysis to identify rental trends over time",
      "Compared usage behavior between casual and registered users",
      "Tested the statistical impact of weather conditions on rentals",
    ],
    result: [
      "Rentals dropped by up to 80% during unfavorable weather",
      "Casual and registered users showed distinct usage behaviors",
      "Weekday usage was consistently higher than weekends",
      "Rentals followed a strong seasonal pattern, peaking in warmer periods",
    ],
    conclusion:
      "Weather and season are the dominant drivers of demand — directly useful for operational planning like bike allocation or low-demand promotions. The casual vs. registered split also shows these are two segments that need different strategies, not one blended approach.",
    stack: ["Python", "Pandas", "Streamlit", "Matplotlib"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/onenonlytw/Bike-Sharing-Usage-Patterns-and-Trends"
      },
      {
        label: "Live Dashboard",
        url: "https://bikes-sharing-analysis.streamlit.app"
      }
    ]
  },
];

export default featuredProjects;
