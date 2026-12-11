import {
  siPython, siCplusplus, siDotnet, siJavascript, siTypescript, siDart, siNumpy, siPandas,
  siScikitlearn, siTensorflow, siPytorch, siJupyter, siStreamlit, siReact, siNextdotjs, siVite,
  siTailwindcss, siHtml5, siCss, siFlutter, siFastapi, siNodedotjs, siExpress, siSpringboot,
  siMysql, siPostgresql, siNeon, siMongodb, siHibernate, siDocker, siGithubactions, siVercel,
  siRailway, siRender, siGit, siPostman, siSwagger,
} from "simple-icons";

// Brand glyphs bundled locally (no CDN), drawn in currentColor so they follow the theme.
const BRAND = {
  Python: siPython, "C++": siCplusplus, JavaScript: siJavascript, TypeScript: siTypescript,
  Dart: siDart, NumPy: siNumpy, Pandas: siPandas, "scikit-learn": siScikitlearn,
  TensorFlow: siTensorflow, PyTorch: siPytorch, Jupyter: siJupyter, Streamlit: siStreamlit,
  React: siReact, "Next.js": siNextdotjs, Vite: siVite, "Tailwind CSS": siTailwindcss,
  HTML5: siHtml5, CSS3: siCss, Flutter: siFlutter, "React Native": siReact, FastAPI: siFastapi,
  "Node.js": siNodedotjs, Express: siExpress, "Spring Boot": siSpringboot,
  "ASP.NET Core": siDotnet, "EF Core": siDotnet, MySQL: siMysql, PostgreSQL: siPostgresql,
  Neon: siNeon, MongoDB: siMongodb, Hibernate: siHibernate, Docker: siDocker,
  "GitHub Actions": siGithubactions, Vercel: siVercel, Railway: siRailway, Render: siRender,
  Git: siGit, Postman: siPostman, Swagger: siSwagger,
};

// Hand-drawn stand-ins for logos the icon set doesn't ship.
const LINE = {
  Java: "M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9z M16 10h1.5a2 2 0 0 1 0 4H16 M8 3c0 1.5 1.5 1.5 1.5 3 M12 3c0 1.5 1.5 1.5 1.5 3",
  "Java Servlets": "M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9z M16 10h1.5a2 2 0 0 1 0 4H16 M8 3c0 1.5 1.5 1.5 1.5 3 M12 3c0 1.5 1.5 1.5 1.5 3",
  Azure: "M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5 4.25 4.25 0 0 1 17.5 18H7z",
  Matplotlib: "M4 20h16 M4 20V4 M8 16l3-5 3 3 5-7",
  Seaborn: "M5 20V11 M10 20V5 M15 20v-6 M20 20V9",
};

export default function SkillIcon({ name }) {
  const brand = BRAND[name];
  if (brand) {
    return (
      <svg className="sk-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d={brand.path} />
      </svg>
    );
  }
  if (name === "C#") {
    return (
      <svg className="sk-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <text x="12" y="17" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace" fill="currentColor">
          C#
        </text>
      </svg>
    );
  }
  return (
    <svg
      className="sk-ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={LINE[name] || "M8 8l-4 4 4 4 M16 8l4 4-4 4"} />
    </svg>
  );
}
