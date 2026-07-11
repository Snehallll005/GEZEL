const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    tagline: {
      type: String,
      trim: true,
      maxlength: 160,
      default: "",
    },

    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      minlength: 20,
      maxlength: 3000,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    githubLink: {
      type: String,
      trim: true,
      default: "",
    },

    liveLink: {
      type: String,
      trim: true,
      default: "",
    },

    techStack: {
      type: [String],
      default: [],
    },

    category: {
      type: String,
      enum: [
        "Web Development",
        "Artificial Intelligence",
        "Mobile App",
        "IoT",
        "Cyber Security",
        "Blockchain",
        "Data Science",
        "Cloud",
        "Developer Tools",
        "Social Impact",
        "Other",
      ],
      default: "Web Development",
    },

    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Intermediate",
    },

    requiredRoles: {
      type: [String],
      default: [],
    },

    requiredSkills: {
      type: [String],
      default: [],
    },

    needMap: {
      uiUx: {
        type: Boolean,
        default: false,
      },
      frontend: {
        type: Boolean,
        default: false,
      },
      backend: {
        type: Boolean,
        default: false,
      },
      database: {
        type: Boolean,
        default: false,
      },
      aiMl: {
        type: Boolean,
        default: false,
      },
      testing: {
        type: Boolean,
        default: false,
      },
      deployment: {
        type: Boolean,
        default: false,
      },
      documentation: {
        type: Boolean,
        default: false,
      },
      presentation: {
        type: Boolean,
        default: false,
      },
    },

    maxTeamSize: {
      type: Number,
      min: 1,
      max: 20,
      default: 4,
    },

    currentTeamSize: {
      type: Number,
      min: 1,
      default: 1,
    },

    collaborationStatus: {
      type: String,
      enum: ["Open", "Paused", "Closed"],
      default: "Open",
    },

    status: {
      type: String,
      enum: ["Idea", "Planning", "Building", "Testing", "Completed"],
      default: "Idea",
    },

    visibility: {
      type: String,
      enum: ["Public", "Private"],
      default: "Public",
    },

    isHackathonProject: {
      type: Boolean,
      default: false,
    },

    hackathonName: {
      type: String,
      trim: true,
      default: "",
    },

    coverImage: {
      type: String,
      default: "",
    },

    screenshots: {
      type: [String],
      default: [],
    },

    tags: {
      type: [String],
      default: [],
    },

    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    bookmarkedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    views: {
      type: Number,
      default: 0,
    },

    applicationCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({
  title: "text",
  description: "text",
  techStack: "text",
  requiredSkills: "text",
  tags: "text",
});

module.exports = mongoose.model("Project", projectSchema);