const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

const evidenceList = [
  {
    title: "Intellectual Property and Copyright Activity",
    caption:
      "This screenshot shows my completion of the Intellectual Property and Copyright activity in the Working Ethically in the IT Industry module. This activity helped me understand that IT professionals need to respect intellectual property rights, copyright rules, and responsible use of digital content. This is important for my future pathway as a Solution Architect because software design and system decisions often involve code, documentation, licences, data, and third-party resources.",
    imageSrc: "evidence/ethics/evidence1.png",
    alt: "Screenshot showing the completed Intellectual Property and Copyright activity in the Working Ethically in the IT Industry module.",
    dataCategory: "ethics",
    category: "Working Ethically in the IT Industry"
  },
  {
    title: "Cybersecurity and Ethical Hacking Reflection",
    caption:
      "This screenshot shows my reflection on cybersecurity and ethical hacking. I discussed an insider threat involving a former employee using a backdoor to access customer contract data, which highlights the importance of access control, security reviews, and ethical responsibility in IT.",
    imageSrc: "evidence/ethics/evidence2.png",
    alt: "Screenshot showing a cybersecurity and ethical hacking reflection about an insider threat and unauthorised access.",
    dataCategory: "ethics",
    category: "Working Ethically in the IT Industry"
  },
  {
    title: "Ethical Thinking Framework Reflection",
    caption:
      "This screenshot shows my reflection on ethical decision-making frameworks. I explained that ethical IT practice should consider people, privacy, security, trust, and professional responsibility, and that the ACS Code of Ethics gives useful guidance for IT-specific issues.",
    imageSrc: "evidence/ethics/evidence3.png",
    alt: "Screenshot showing a reflection response about ethical decision-making frameworks and the ACS Code of Ethics.",
    dataCategory: "ethics",
    category: "Working Ethically in the IT Industry"
  },
  {
    title: "Working Ethically Module Summary Reflection",
    caption:
      "This screenshot shows my module summary reflection. I explained that the most valuable learning was understanding ethical challenges such as data privacy, cybersecurity threats, and insider risks, and how IT professionals must protect users and maintain trust.",
    imageSrc: "evidence/ethics/evidence4.png",
    alt: "Screenshot showing a module summary reflection about ethical challenges, privacy, cybersecurity, and insider risks in IT.",
    dataCategory: "ethics",
    category: "Working Ethically in the IT Industry"
  },
  {
    title: "Working with RAPs",
    caption:
      "This screenshot shows my completion of the Working with RAPs activity in the Indigenous Professional Capability module. The activity helped me understand different levels of Reconciliation Action Plans, including Reflect, Innovate, Stretch, and Elevate. This learning is important because IT professionals and future Solution Architects should understand how organisations can support reconciliation through respectful, structured, and accountable professional practices.",
    imageSrc: "evidence/indigenous/evidence1.png",
    alt: "Screenshot showing a completed Working with RAPs activity with 100% correct answers in the Indigenous Professional Capability module.",
    dataCategory: "indigenous",
    category: "Indigenous Professional Capability"
  },
  {
    title: "Indigenous Professional Capability Module Summary Reflection",
    caption:
      "This screenshot shows my module summary reflection for the Indigenous Professional Capability module. I reflected on the value of Free, Prior and Informed Consent, and how working with Indigenous communities should involve respectful engagement, permission, and shared decision-making. This learning helped me understand that professional IT practice should respect culture, community knowledge, and ethical responsibility.",
    imageSrc: "evidence/indigenous/evidence2.png",
    alt: "Screenshot showing a module summary reflection about Free, Prior and Informed Consent and respectful engagement with Indigenous communities.",
    dataCategory: "indigenous",
    category: "Indigenous Professional Capability"
  },
  {
    title: "Assessment 1 Quiz Result",
    caption:
      "This screenshot shows my result for Cybersecurity Assessment 1 in the Introduction to Cybersecurity module. I achieved 19 out of 20, which demonstrates my understanding of foundational cybersecurity concepts introduced in the module. This learning supports my career goal of becoming a Solution Architect because secure enterprise systems require awareness of cybersecurity risks, threats, and protection strategies.",
    imageSrc: "evidence/cybersecurity/evidence1.png",
    alt: "Screenshot showing the Cybersecurity Assessment 1 quiz result with a score of 19 out of 20.",
    dataCategory: "cybersecurity",
    category: "Introduction to Cybersecurity"
  },
  {
    title: "Assessment 2 Quiz Result",
    caption:
      "This screenshot shows my result for Cybersecurity Assessment 2 in the Introduction to Cybersecurity module. I achieved 18 out of 20, which provides evidence of my continued learning and understanding of cybersecurity concepts. This activity helped me strengthen my knowledge of security principles that are important for designing safe and reliable enterprise systems as a future Solution Architect.",
    imageSrc: "evidence/cybersecurity/evidence2.png",
    alt: "Screenshot showing the Cybersecurity Assessment 2 quiz result with a score of 18 out of 20.",
    dataCategory: "cybersecurity",
    category: "Introduction to Cybersecurity"
  },
  {
    title: "GitHub Essentials Quiz 1 Result",
    caption:
      "This screenshot shows my result for GitHub Essentials Quiz 1 in the Software Development module. I achieved 9 out of 10, which demonstrates my understanding of basic GitHub concepts. This learning supports my development as a future Solution Architect because version control and collaboration tools are important for managing software projects and working with development teams.",
    imageSrc: "evidence/software/evidence1.png",
    alt: "Screenshot showing the GitHub Essentials Quiz 1 result with a score of 9 out of 10.",
    dataCategory: "software",
    category: "Software Development"
  },
  {
    title: "GitHub Workflow Quiz 2 Result",
    caption:
      "This screenshot shows my result for GitHub Workflow Quiz 2 in the Software Development module. I achieved 10 out of 10, which provides evidence of my understanding of GitHub workflows and collaborative development practices. This is relevant to my Solution Architect pathway because architects need to understand how teams manage code changes, branches, reviews, and project collaboration.",
    imageSrc: "evidence/software/evidence2.png",
    alt: "Screenshot showing the GitHub Workflow Quiz 2 result with a score of 10 out of 10.",
    dataCategory: "software",
    category: "Software Development"
  },
  {
    title: "Cloud Computing Subject Enrolment",
    caption:
      "This screenshot shows that I am enrolled in the subject Cloud Computing and Software as a Service. This subject supports Goal 4 of my Professional Learning Plan by helping me develop knowledge of cloud computing concepts, cloud service models, and platform-based application development. This learning is directly relevant to my future pathway as a Solution Architect.",
    imageSrc: "evidence/cloud/evidence1.png",
    alt: "Screenshot showing enrolment in the Cloud Computing and Software as a Service subject.",
    dataCategory: "cloud",
    category: "Cloud Computing"
  },
  {
    title: "Cloud Computing Assignments",
    caption:
      "This screenshot shows the assignments in the Cloud Computing and Software as a Service subject. The assignments include Application Development using Force.com PaaS and an AWS-based application deployment task. These activities provide evidence that I am actively developing practical cloud computing skills related to platform services, application development, and cloud deployment.",
    imageSrc: "evidence/cloud/evidence2.png",
    alt: "Screenshot showing assignments for the Cloud Computing and Software as a Service subject.",
    dataCategory: "cloud",
    category: "Cloud Computing"
  },
  {
    title: "Force.com PaaS Application Development",
    caption:
      "This screenshot shows the application I developed using the Force.com Platform as a Service environment for Assignment 2 in the Cloud Computing and Software as a Service subject. This evidence demonstrates practical experience with cloud-based application development and helped me understand how PaaS platforms support application creation without requiring developers to manage all underlying infrastructure.",
    imageSrc: "evidence/cloud/evidence3.png",
    alt: "Screenshot showing a Salesforce Force.com application developed for a cloud computing assignment.",
    dataCategory: "cloud",
    category: "Cloud Computing"
  },
  {
    title: "AWS Application Deployment Requirement",
    caption:
      "This screenshot shows the requirements for Assignment 3 in the Cloud Computing and Software as a Service subject, which includes an architecture overview and a developed system in AWS. Although this assignment is still in progress, it provides evidence that I am continuing to develop cloud deployment and architecture skills. This connects directly to my goal of building cloud architecture skills for enterprise systems.",
    imageSrc: "evidence/cloud/evidence4.png",
    alt: "Screenshot showing assignment requirements for developing and deploying a system in AWS.",
    dataCategory: "cloud",
    category: "Cloud Computing"
  }
];

const evidenceGrid = document.getElementById("evidenceGrid");

function renderEvidence(items) {
  evidenceGrid.innerHTML = items
    .map((evidence) => {
      return `
        <article 
          class="evidence-card" 
          data-category="${evidence.dataCategory}"
          data-title="${evidence.title}"
          data-caption="${evidence.caption}"
          data-image="${evidence.imageSrc}"
          data-alt="${evidence.alt}"
        >
          <img 
            src="${evidence.imageSrc}" 
            alt="${evidence.alt}"
          >

          <div class="card-content">
            <span class="category">${evidence.category}</span>
            <h3>${evidence.title}</h3>
            <p>${evidence.caption}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

renderEvidence(evidenceList);

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.getElementById("modalClose");

document.addEventListener("click", (event) => {
  const article = event.target.closest(".evidence-card");

  if (!article) return;

  modalImage.src = article.dataset.image;
  modalImage.alt = article.dataset.alt;
  modalTitle.textContent = article.dataset.title;
  modalCaption.textContent = article.dataset.caption;

  imageModal.classList.add("show");
});

modalClose.addEventListener("click", () => {
  imageModal.classList.remove("show");
});

imageModal.addEventListener("click", (event) => {
  if (event.target === imageModal) {
    imageModal.classList.remove("show");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    imageModal.classList.remove("show");
  }
});

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.evidence-card');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const selectedCategory = button.dataset.filter;

    cards.forEach((card) => {
      const cardCategory = card.dataset.category;

      if (selectedCategory === 'all' || selectedCategory === cardCategory) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});