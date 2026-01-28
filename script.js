// Jobs data embedded directly to avoid CORS issues
const jobsData = [
  {
    "id": 1,
    "company": "Photosnap",
    "logo": "./images/photosnap.svg",
    "new": true,
    "featured": true,
    "position": "Senior Frontend Developer",
    "role": "Frontend",
    "level": "Senior",
    "postedAt": "1d ago",
    "contract": "Full Time",
    "location": "USA Only",
    "languages": ["HTML", "CSS", "JavaScript"],
    "tools": []
  },
  {
    "id": 2,
    "company": "Manage",
    "logo": "./images/manage.svg",
    "new": true,
    "featured": true,
    "position": "Fullstack Developer",
    "role": "Fullstack",
    "level": "Midweight",
    "postedAt": "1d ago",
    "contract": "Part Time",
    "location": "Remote",
    "languages": ["Python"],
    "tools": ["React"]
  },
  {
    "id": 3,
    "company": "Account",
    "logo": "./images/account.svg",
    "new": true,
    "featured": false,
    "position": "Junior Frontend Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "2d ago",
    "contract": "Part Time",
    "location": "USA Only",
    "languages": ["JavaScript"],
    "tools": ["React", "Sass"]
  },
  {
    "id": 4,
    "company": "MyHome",
    "logo": "./images/myhome.svg",
    "new": false,
    "featured": false,
    "position": "Junior Frontend Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "5d ago",
    "contract": "Contract",
    "location": "USA Only",
    "languages": ["CSS", "JavaScript"],
    "tools": []
  },
  {
    "id": 5,
    "company": "Loop Studios",
    "logo": "./images/loop-studios.svg",
    "new": false,
    "featured": false,
    "position": "Software Engineer",
    "role": "Fullstack",
    "level": "Midweight",
    "postedAt": "1w ago",
    "contract": "Full Time",
    "location": "Worldwide",
    "languages": ["JavaScript", "Ruby"],
    "tools": ["Sass"]
  },
  {
    "id": 6,
    "company": "FaceIt",
    "logo": "./images/faceit.svg",
    "new": false,
    "featured": false,
    "position": "Junior Backend Developer",
    "role": "Backend",
    "level": "Junior",
    "postedAt": "2w ago",
    "contract": "Full Time",
    "location": "UK Only",
    "languages": ["Ruby"],
    "tools": ["RoR"]
  },
  {
    "id": 7,
    "company": "Shortly",
    "logo": "./images/shortly.svg",
    "new": false,
    "featured": false,
    "position": "Junior Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "2w ago",
    "contract": "Full Time",
    "location": "Worldwide",
    "languages": ["HTML", "JavaScript"],
    "tools": ["Sass"]
  },
  {
    "id": 8,
    "company": "Insure",
    "logo": "./images/insure.svg",
    "new": false,
    "featured": false,
    "position": "Junior Frontend Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "2w ago",
    "contract": "Full Time",
    "location": "USA Only",
    "languages": ["JavaScript"],
    "tools": ["Vue", "Sass"]
  },
  {
    "id": 9,
    "company": "Eyecam Co.",
    "logo": "./images/eyecam-co.svg",
    "new": false,
    "featured": false,
    "position": "Full Stack Engineer",
    "role": "Fullstack",
    "level": "Midweight",
    "postedAt": "3w ago",
    "contract": "Full Time",
    "location": "Worldwide",
    "languages": ["JavaScript", "Python"],
    "tools": ["Django"]
  },
  {
    "id": 10,
    "company": "The Air Filter Company",
    "logo": "./images/the-air-filter-company.svg",
    "new": false,
    "featured": false,
    "position": "Front-end Dev",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "1mo ago",
    "contract": "Part Time",
    "location": "Worldwide",
    "languages": ["JavaScript"],
    "tools": ["React", "Sass"]
  }
];

// Global state
let activeFilters = {
  role: [],
  level: [],
  languages: [],
  tools: []
};

// DOM Elements (will be initialized in initJobs)
let jobListingsContainer;
let filterBar;
let filterTagsContainer;
let clearBtn;

// Initialize jobs on page load
function initJobs() {
  // Get DOM elements
  jobListingsContainer = document.getElementById('jobListings');
  filterBar = document.getElementById('filterBar');
  filterTagsContainer = document.getElementById('filterTags');
  clearBtn = document.getElementById('clearBtn');
  
  // Set up event listeners
  if (clearBtn) {
    clearBtn.addEventListener('click', clearFilters);
  }
  
  // Render jobs
  renderJobs(jobsData);
}

// Render job listings
function renderJobs(jobs) {
  jobListingsContainer.innerHTML = '';
  
  if (jobs.length === 0) {
    jobListingsContainer.innerHTML = '<p style="text-align: center; color: var(--gray-400); padding: 40px;">No jobs found matching your filters.</p>';
    return;
  }

  jobs.forEach(job => {
    const jobCard = createJobCard(job);
    jobListingsContainer.appendChild(jobCard);
  });
}

// Create job card element
function createJobCard(job) {
  const card = document.createElement('div');
  card.className = `job-card ${job.featured ? 'featured' : ''}`;

  const content = document.createElement('div');
  content.className = 'job-card-content';

  // Logo
  const logoDiv = document.createElement('div');
  logoDiv.className = 'job-logo';
  const logoImg = document.createElement('img');
  logoImg.src = job.logo;
  logoImg.alt = `${job.company} logo`;
  logoDiv.appendChild(logoImg);

  // Job Info
  const jobInfo = document.createElement('div');
  jobInfo.className = 'job-info';

  // Header with company and badges
  const header = document.createElement('div');
  header.className = 'job-header';
  
  const company = document.createElement('span');
  company.className = 'job-company';
  company.textContent = job.company;
  header.appendChild(company);

  const badges = document.createElement('div');
  badges.className = 'job-badges';
  
  if (job.new) {
    const newBadge = document.createElement('span');
    newBadge.className = 'badge badge-new';
    newBadge.textContent = 'New!';
    badges.appendChild(newBadge);
  }
  
  if (job.featured) {
    const featuredBadge = document.createElement('span');
    featuredBadge.className = 'badge badge-featured';
    featuredBadge.textContent = 'Featured';
    badges.appendChild(featuredBadge);
  }
  
  header.appendChild(badges);
  jobInfo.appendChild(header);

  // Position
  const position = document.createElement('h2');
  position.className = 'job-position';
  position.textContent = job.position;
  jobInfo.appendChild(position);

  // Meta information
  const meta = document.createElement('div');
  meta.className = 'job-meta';
  
  const postedAt = document.createElement('span');
  postedAt.className = 'job-meta-item';
  postedAt.textContent = job.postedAt;
  meta.appendChild(postedAt);

  const contract = document.createElement('span');
  contract.className = 'job-meta-item';
  contract.textContent = job.contract;
  meta.appendChild(contract);

  const location = document.createElement('span');
  location.className = 'job-meta-item';
  location.textContent = job.location;
  meta.appendChild(location);

  jobInfo.appendChild(meta);

  // Tags
  const tags = document.createElement('div');
  tags.className = 'job-tags';

  // Role tag
  const roleTag = createTag(job.role, 'role');
  tags.appendChild(roleTag);

  // Level tag
  const levelTag = createTag(job.level, 'level');
  tags.appendChild(levelTag);

  // Language tags
  job.languages.forEach(lang => {
    const langTag = createTag(lang, 'languages');
    tags.appendChild(langTag);
  });

  // Tool tags
  job.tools.forEach(tool => {
    const toolTag = createTag(tool, 'tools');
    tags.appendChild(toolTag);
  });

  content.appendChild(logoDiv);
  content.appendChild(jobInfo);
  card.appendChild(content);
  card.appendChild(tags);

  return card;
}

// Create tag element
function createTag(text, category) {
  const tag = document.createElement('button');
  tag.className = 'tag';
  tag.textContent = text;
  tag.addEventListener('click', () => addFilter(category, text));
  return tag;
}

// Add filter
function addFilter(category, value) {
  if (!activeFilters[category].includes(value)) {
    activeFilters[category].push(value);
    updateFilterBar();
    filterJobs();
  }
}

// Remove filter
function removeFilter(category, value) {
  activeFilters[category] = activeFilters[category].filter(v => v !== value);
  updateFilterBar();
  filterJobs();
}

// Clear all filters
function clearFilters() {
  activeFilters = {
    role: [],
    level: [],
    languages: [],
    tools: []
  };
  updateFilterBar();
  filterJobs();
}

// Update filter bar
function updateFilterBar() {
  const hasFilters = Object.values(activeFilters).some(arr => arr.length > 0);
  
  if (hasFilters) {
    filterBar.style.display = 'flex';
    filterTagsContainer.innerHTML = '';

    Object.entries(activeFilters).forEach(([category, values]) => {
      values.forEach(value => {
        const filterTag = document.createElement('div');
        filterTag.className = 'filter-tag';
        
        const tagName = document.createElement('span');
        tagName.className = 'filter-tag-name';
        tagName.textContent = value;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'filter-tag-remove';
        removeBtn.innerHTML = '<img src="./images/icon-remove.svg" alt="Remove">';
        removeBtn.addEventListener('click', () => removeFilter(category, value));
        
        filterTag.appendChild(tagName);
        filterTag.appendChild(removeBtn);
        filterTagsContainer.appendChild(filterTag);
      });
    });
  } else {
    filterBar.style.display = 'none';
  }
}

// Filter jobs based on active filters
function filterJobs() {
  const filteredJobs = jobsData.filter(job => {
    // Check role
    if (activeFilters.role.length > 0 && !activeFilters.role.includes(job.role)) {
      return false;
    }

    // Check level
    if (activeFilters.level.length > 0 && !activeFilters.level.includes(job.level)) {
      return false;
    }

    // Check languages - job must have ALL selected languages
    if (activeFilters.languages.length > 0) {
      const hasAllLanguages = activeFilters.languages.every(lang => 
        job.languages.includes(lang)
      );
      if (!hasAllLanguages) {
        return false;
      }
    }

    // Check tools - job must have ALL selected tools
    if (activeFilters.tools.length > 0) {
      const hasAllTools = activeFilters.tools.every(tool => 
        job.tools.includes(tool)
      );
      if (!hasAllTools) {
        return false;
      }
    }

    return true;
  });

  renderJobs(filteredJobs);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initJobs);
} else {
  initJobs();
}

