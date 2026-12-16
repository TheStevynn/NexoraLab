import express from "express";

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));

function requestLogger(req, res, next) {
  const time = new Date().toLocaleTimeString();

  console.log(
    `[Nexora] ${time} | ${req.method} ${req.path}`
  );

  next();
}

app.use(requestLogger);

app.use(express.static("public"));

function managementAnnouncement(req, res, next) {
  res.locals.announcement =
    "All alignment initiatives are now aligned with our alignment roadmap.";

  next();
}

app.use(managementAnnouncement);

function teamPageTracker(req, res, next) {
  console.log(
    "[Brent] Leadership directory engagement detected."
  );

  next();
}

const team = [
  {
    id: 1,
    name: "Blaine Sterling",
    title: "Chief Executive Officer",
    description: "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
    image: "/images/blaine.jpg",
    department: "Executive",
    status: "Active"
  },
  {
    id: 2,
    name: "Eli Mercer",
    title: "Senior Full-Stack Solutions Architect",
    description: "Builds the things management has already announced.",
    image: "/images/eli.jpg",
    department: "Development",
    status: "Active"
  },
  {
    id: 3,
    name: "Madison Vale",
    title: "Vice President of People, Culture & Human Optimization",
    description: "Helping employees reach their full algorithmically determined potential.",
    image: "/images/madison.jpg",
    department: "Human Optimization",
    status: "Active"
  },
  {
    id: 4,
    name: "Brent Chadwick",
    title: "Director of Strategic Alignment & Synergy",
    description: "Aligning strategic outcomes with other strategically aligned outcomes.",
    image: "/images/brent.jpg",
    department: "Strategy",
    status: "Active"
  },
  {
    id: 5,
    name: "Tyler Blevins",
    title: "Director of Emerging Possibilities",
    description: "Responsible for identifying opportunities that may or may not exist.",
    image: "/images/eli.jpg",
    department: "Innovation",
    status: "Active"
  }
];

const services = [
  {
    id: 1,
    name: "AI Strategy",
    category: "Consulting"
  },
  {
    id: 2,
    name: "Digital Transformation",
    category: "Technology"
  },
  {
    id: 3,
    name: "Strategic Alignment",
    category: "Apparently a Service"
  },
  {
    id: 4,
    name: "Meeting Transformation",
    category: "Organizational Optimization"
  }
];

const PORT = process.env.PORT || 3000;

app.get("/api/team", (req, res) => {
  res.json(team);
});

app.get("/api/services", (req, res) => {
  res.json(services);
});

app.get("/", (req, res) => {
  res.render("home", {
    pageTitle: "Home",
    activePage: "home"
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    pageTitle: "About Nexora",
    companyMessage: "Empowering innovation through strategic synergy.",
    activePage: "about"
  });
});

app.get("/services", (req, res) => {
  res.render("services", {
    pageTitle: "Our Services"
  });
});

app.get("/innovation", (req, res) => {
  res.render("simple-page", {
    pageTitle: "Innovation",
    pageMessage:
      "Nexora transforms emerging possibilities into scalable innovation ecosystems designed for tomorrow's opportunities."
  });
});

app.get("/careers", (req, res) => {
  res.render("simple-page", {
    pageTitle: "Careers",
    pageMessage:
      "Join Nexora and become part of a future-focused culture where human potential and intelligent systems grow together."
  });
});

app.get("/synergy", (req, res) => {
  res.render("simple-page", {
    pageTitle: "Synergy",
    pageMessage:
      "Synergy happens when aligned stakeholders leverage cross-functional momentum toward shared strategic outcomes."
  });
});

app.get("/leadership", (req, res) => {
  res.render("simple-page", {
    pageTitle: "Leadership",
    pageMessage: "Meet the leadership team at Nexora Solutions."
  });
});

app.get("/employee-survival-guide", (req, res) => {
  res.render("simple-page", {
    pageTitle: "Employee Survival Guide",
    pageMessage:
      "The best employee safety protocols are never the most obvious ones."
  });
});

app.get("/team", teamPageTracker, (req, res) => {
  res.render("team", {
    pageTitle: "Meet the Nexora Leadership Team",
    departmentMessage: "Innovation is our strategy. Alignment is our passion.",
    managementName: "Brent Chadwick",
    managementMessage:
      "We are proud to announce the official launch of Nexora Solutions' new digital home, aligning our people, purpose, and strategic vision in one forward-facing experience for clients and partners.",
    employees: team,
    activePage: "team"
  });
});

app.get("/request", (req, res) => {
  res.render("request", {
    pageTitle: "Contact Nexora",
    activePage: "contact"
  });
});

app.post("/request", (req, res) => {
  const { name, category, message } = req.body;

  if (
    typeof name !== "string" ||
    typeof category !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !category.trim() ||
    !message.trim()
  ) {
    return res.status(400).render("simple-page", {
      pageTitle: "Incomplete Request",
      pageMessage: "Please complete all required fields.",
      activePage: "contact"
    });
  }

  console.log("New Nexora request received.");
  console.log("Category:", category);

  res.render("request-success", {
    pageTitle: "Request Received",
    name,
    category,
    activePage: "contact"
  });
});

app.use((req, res) => {
  res.status(404).render("404", {
    pageTitle: "Page Not Found"
  });
});

app.use((err, req, res, next) => {
  console.error("[Nexora Error]", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).render("500", {
    pageTitle: "Something Went Wrong"
  });
});

app.listen(PORT, () => {
  console.log(`Nexora server running on port ${PORT}`);
});
