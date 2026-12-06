document.addEventListener("DOMContentLoaded", function() {

    // 1. Navbar Scroll Effect + Scrollspy
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('#navMenu a[href^="#"]');
    const sections = document.querySelectorAll('section[id], footer[id]');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Scrollspy: highlight the nav link whose section is in view
            let current = '';
            sections.forEach(sec => {
                const sectionTop = sec.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    current = sec.getAttribute('id');
                }
            });
            navLinks.forEach(link => {
                link.classList.remove('active-link');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active-link');
                }
            });
        });
    }

    // 1b. Hamburger menu toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu   = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.classList.toggle('open', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen);
        });
        // Close menu when a link is tapped
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', false);
            });
        });
    }

    // 2. Intersection Observer for Fade-In Animations
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // 3. Project Details Database
    const projectDetails = {
        "field-service-nlp": {
            course: "CPE C314 | Artificial Intelligence 2",
            title: "Automated Structuring of Field Service Reports",
            subtitle: "AUTOMATED STRUCTURING OF FIELD SERVICE REPORTS FOR RECORD ENTRY USING INFORMATION EXTRACTION AND TEXT CLASSIFICATION",
            description: "An end-to-end NLP and document processing pipeline designed to digitize and extract critical structured records from handwritten and scanned field service reports for Scientific Biotech Specialties, Inc. (SBSI). The system addresses the \"double handling\" bottleneck where Field Service Engineers write reports by hand then manually re-enter them into Bitrix — introducing transcription errors and delays. The proposed pipeline chains a TrOCR front-end for handwriting recognition with CRF-based and fine-tuned RoBERTa models for information extraction and text classification, outputting structured, human-reviewable Bitrix-ready records. A prototype was built using PaddleOCR and pilot-tested on 20 service reports, achieving a mean review time of ~7 minutes per record.",
            contributions: "Writing in IEEE format forced a level of precision I wasn't used to — every claim had to be traceable to a source or a measured result. The hardest part was honestly scoping the evaluation: the full CRF vs. transformer model comparison was designed but not completed within the semester, so we had to frame the pilot OCR results carefully. That tension between what was planned and what was implemented taught me more about research integrity than any lecture did. Seeing the pipeline run on actual handwritten reports made every abstract NLP concept tangible — the OCR results were humbling (89.5% word error rate on raw output), but that's exactly what made the human-in-the-loop design make sense.",
            status: null,
            sections: [
                {
                    title: "Architecture & Methodology",
                    type: "description",
                    text: "The pipeline chains a TrOCR vision-encoder-decoder for optical character recognition on handwritten forms, a Conditional Random Field (CRF) layer for token-level named entity recognition, and a fine-tuned RoBERTa classification backbone for document categorization. A human-in-the-loop review interface allows operators to correct and confirm each extracted field before the record is saved. A rule-based chatbot enables querying and summarizing saved records, mirroring a Bitrix record-creation workflow locally. Evaluated using OCR noise metrics (CER: 59.1% macro-average) and field extraction agreement rates."
                },
                {
                    title: "Demo Video",
                    type: "embed",
                    description: "Demonstration of the prototype NLP pipeline: photo of a handwritten field service report → PaddleOCR draft → structured human-in-the-loop review interface → confirmed Bitrix-ready record.",
                    embedUrl: "https://drive.google.com/file/d/19lZACVgllcSplsltyS9aP0iq_dRRMmOw/preview"
                },
                {
                    title: "Documentation",
                    type: "buttons",
                    items: [
                        { label: "IEEE Journal Documentation (PDF)", url: "learning artifacts/CPE C314/NLP_Final Project_Documentation_GUBAT, MANALO, VILLARDE.pdf" },
                        { label: "Demo Video (Google Drive)", url: "https://drive.google.com/file/d/19lZACVgllcSplsltyS9aP0iq_dRRMmOw/view?usp=sharing" }
                    ]
                }
            ],
            technologies: ["Python", "PaddleOCR", "TrOCR", "RoBERTa / BERT", "CRF", "Hugging Face Transformers", "NLP", "spaCy"],
            sdg: {
                number: 9,
                title: "Industry, Innovation and Infrastructure",
                description: "Modernizes enterprise data processing by replacing manual paper workflows with automated intelligent document extraction, reducing transcription errors and delays for field service industries.",
                imgSrc: "images/sdg/9.jpg"
            }
        },
        "student-stress-ml": {
            course: "CPE C407/401G | Cognate 3 — Data Science",
            title: "Predicting Student Stress from Sleep, Study, and Caffeine Habits",
            subtitle: "PREDICTING STUDENT STRESS FROM SLEEP, STUDY, AND CAFFEINE HABITS: A COMPARATIVE STUDY OF LINEAR, LOGISTIC, AND K-NEAREST NEIGHBORS CLASSIFIERS",
            description: "A quantitative, cross-sectional supervised ML study evaluating whether three basic lifestyle indicators — nightly sleep, weekly study time, and daily caffeine intake — can classify student-reported stress as high or low. An original dataset was curated via a digital survey titled \"Student Lifestyle and Academic Well-being,\" yielding 138 clean responses (n=138, 64.5% High Stress). Three classifiers were trained on a stratified 80/20 split: a Ridge linear classifier, Logistic Regression, and K-Nearest Neighbors (K=21, tuned by 5-fold cross-validation). All predictors were z-score standardized on training data only to prevent leakage.",
            contributions: "Curated an original primary dataset from scratch and ran the full ML pipeline — cleaning, scaling, training, and evaluation — with no data leakage. Sleep emerged as the dominant predictor (r = −0.293 with stress), while study time had almost no association. Under repeated 5-fold stratified cross-validation (50 evaluations per model), Logistic Regression achieved the best balance: accuracy 0.666, precision 0.693, F1-score 0.770. The key finding — that these three variables alone fall short of reliable standalone stress classification — directly supports the research literature arguing that stress is multi-causal. The study contributes a reproducible, openly documented baseline that future researchers can extend with richer predictors or validated stress scales.",
            status: null,
            sections: [
                {
                    title: "Key Results",
                    type: "description",
                    text: "Under repeated stratified cross-validation: Logistic Regression led in accuracy (0.666) and F1-score (0.770); Ridge classifier led in recall (0.874); K-NN ranked lowest overall. On the held-out test set (n=28), K-NN achieved accuracy 0.679 and F1 0.780. All models reached recall ≈ 0.889 for High Stress. Critically, no classifier clearly outperformed the majority-class baseline (accuracy 0.645), since differences between models were smaller than fold-to-fold standard deviations — indicating the three lifestyle variables carry limited but real predictive signal."
                },
                {
                    title: "Methodology",
                    type: "description",
                    text: "Dataset: 146 raw survey responses → 138 after removing 8 duplicate submissions. Predictors: sleep (mean 6.17h, SD 1.32), weekly study time (mean 15.09h, SD 19.56 — strongly right-skewed), caffeine intake (mean 1.84 cups/day). Target: binary self-reported stress (High=1, Low=0). Preprocessing: z-score standardization, stratified 80/20 split with fixed seed. Models: Ridge classifier, Logistic Regression (L2), K-NN with K selected from odd values 1–31 by 5-fold CV maximizing High Stress F1 (best K=21). Evaluation: accuracy, precision, recall, F1-score; repeated 10×5-fold stratified cross-validation."
                },
                {
                    title: "Documentation",
                    type: "buttons",
                    items: [
                        { label: "Final Project Report (PDF)", url: "learning artifacts/Gubat_FinalProjectGrp1.pdf" }
                    ]
                }
            ],
            technologies: ["Python", "scikit-learn", "Logistic Regression", "K-NN", "Ridge Classifier", "pandas", "NumPy", "Matplotlib", "Seaborn"],
            sdg: {
                number: 3,
                title: "Good Health and Well-Being",
                description: "Uses data-driven classification to identify lifestyle risk factors for student stress, contributing a reproducible framework for preventative mental wellness screening in academic institutions.",
                imgSrc: "images/sdg/3.jpg"
            }
        },
        "pose-estimation": {
            course: "CPE C313 | Artificial Intelligence",
            title: "Web-Based Human Pose Estimation System for Real-Time Squat Form Correction using Teachable Machine",
            description: "This AI-powered \"Squat Coach\" mitigates the biomechanical risks of unsupervised home fitness by providing real-time form correction. Utilizing a Python script with OpenCV and the MediaPipe Pose Landmarker, the system tracks 33 skeletal keypoints to evaluate postural alignment. Built on a PoseNet architecture via Google Teachable Machine, the model achieved a 93.48% overall accuracy and perfect 1.00 specificity. This ensures high sensitivity to improper form, delivering a robust, low-latency feedback loop for user safety.",
            contributions: "Building this Squat Coach addressed the health risk of unsupervised home workouts by creating an automated form-correction system. Working hands-on with OpenCV and MediaPipe to track 33 skeletal keypoints, then validating the model with confusion matrices and ROC-AUC analysis, bridged classroom theory with real production data science. The 93.48% accuracy and perfect 1.00 specificity demonstrated that accessible, in-browser AI can meaningfully reduce injury risk without expensive equipment.",
            sections: [
                {
                    title: "Resources",
                    type: "buttons",
                    items: [
                        { label: "Lab Activities & PTs", url: "https://drive.google.com/file/d/1M78s1P0ibNNj8WQrPBewZG5W9FLQOtd0/view?usp=sharing" },
                        { label: "Journal Article", url: "https://drive.google.com/file/d/1InTvSTjd5x210TqIQhGAZAW96OGwUp4K/view?usp=sharing" },
                        { label: "Source Codes", url: "https://drive.google.com/file/d/1w2DYkX1uSCf43FIlWJ0vSNzvzOdcG9w5/view?usp=sharing" }
                    ]
                },
                {
                    title: "Demonstration",
                    type: "media",
                    description: "This project demonstrates the real-time capabilities of the AI-powered squat form correction system.",
                    videoUrl: "videos/AI demo.mp4"
                }
            ],
            technologies: ["Python", "Teachable Machine", "Web Development", "Computer Vision"],
            sdg: {
                number: 4,
                title: "Quality Education",
                description: "This project aligns with SDG 4 by providing innovative tools for improved education quality.",
                imgSrc: "images/sdg/4.jpg" // e.g. "images/sdg-4.png"
            }
        },
        "face-recognition": {
            course: "CPE C305, CPE C306 | Digital Signal Processing & Microcontroller",
            title: "Raspberry Pi-Based Face Recognition Classroom Attendance",
            description: "The AI-Based Face Recognition Attendance System is a biometric solution designed to eliminate proxy attendance and manual logging errors by verifying students through unique facial features. Powered by a Raspberry Pi 4B, the system utilizes OpenCV and the LBPH algorithm to process live camera feeds for real-time identification and automated logging. It features a guided 3D enrollment module and integrates with Firebase to maintain a secure, cloud-synchronized attendance database accessible across devices.",
            sections: [
                {
                    title: "Documentation",
                    type: "buttons",
                    items: [
                        { label: "Documentation", url: "https://drive.google.com/file/d/1_3eCuGzC6T9t8dYM917FDV4GxwMflvsp/view?usp=sharing" }
                    ]
                },
                {
                    title: "Software Demonstration",
                    type: "media",
                    description: "This demonstration highlights the system's real-time facial inference and instant cloud-synchronization for automated, error-free attendance logging.",
                    videoUrl: "videos/attendance demo.mp4"
                },
                {
                    title: "Software Screenshots",
                    type: "gallery",
                    images: [
                        { src: "images/rpi 1.png", alt: "Screenshot 1" }, // e.g. "images/attendance-ss-1.png"
                        { src: "images/rpi 2.png", alt: "Screenshot 2" }, // e.g. "images/attendance-ss-2.png"
                        { src: "images/rpi 3.png", alt: "Screenshot 3" }, // e.g. "images/attendance-ss-3.png"
                        { src: "images/rpi 4.png", alt: "Screenshot 4" }  // e.g. "images/attendance-ss-4.png"
                    ]
                }
            ],
            technologies: ["Raspberry Pi", "Python", "OpenCV", "Face Recognition"],
            sdg: {
                number: 4,
                title: "Quality Education",
                description: "This project enhances educational efficiency through automated attendance management.",
                imgSrc: "images/sdg/4.jpg" // e.g. "images/sdg-4.png"
            }
        },
        "save-share": {
            course: "EGR C204 | Technopreneurship",
            title: "Save&Share (FarVent) | Full-Stack Tech Startup",
            description: "The Save&Share mobile app by FarVent is a hyper-localized surplus marketplace combating urban food waste. Independent eateries lose up to 15% of daily revenue to unsold surplus, while the food service sector drives 10% of global waste. Save&Share lets merchants instantly list end-of-day prepared meals and near-expiry ingredients at discounted prices for nearby consumers. Built with Flutter, Firebase, Google Maps API, and local payment integration, the platform automates unsold item redistribution to NGOs and enforces PD 856 liability waivers to ensure a secure, zero-waste ecosystem.",
            contributions: "Designing this platform around the financial constraints of local MSMEs required applying real economic engineering judgment — not just technical skill. Implementing real-time geolocation mapping to connect eateries and consumers solved a genuinely complex distribution problem. Enforcing PD 856 public health liability waivers reflects the responsibility engineers carry when deploying food-safety-adjacent software. At a broader level, the platform directly addresses urban food waste and landfill emissions, turning an everyday inefficiency into recovered operating capital for small businesses. Leading FarVent as Project Manager through the Wadhwani Foundation assessment process showed that lean, self-sustaining tech ventures can empower communities through accessible tools.",
            sections: [
                {
                    title: "Milestones",
                    type: "buttons",
                    items: [
                        { label: "Wadhwani Milestone 1", url: "https://drive.google.com/file/d/15OOEpy46Fd-OpwJ6900lUefhlcSIKhn2/view?usp=sharing" },
                        { label: "Wadhwani Milestone 2", url: "https://drive.google.com/file/d/1rgQZ7rwExLELMrRAgSytQQnRtFDjImC8/view?usp=sharing" },
                        { label: "Wadhwani Milestone 3", url: "https://drive.google.com/file/d/1GpvXP05SyYlsb4hMnGHRwReniWoMgNdU/view?usp=sharing" }
                    ]
                },
                {
                    title: "Pitch & Final Documentation",
                    type: "buttons",
                    items: [
                        { label: "Final Pitch Deck", url: "https://drive.google.com/file/d/1Vqm308B0Zu-hUhcXxfj-eNbRVWfQ52BM/view?usp=sharing" }
                    ]
                },
                {
                    title: "Software Demonstration",
                    type: "media",
                    description: "Welcome to the interactive prototype demonstration for Save&Share. This walkthrough highlights our platform's streamlined user experience, specifically engineered to eliminate liquidation friction for non-technical eatery owners.",
                    videoUrl: "videos/techno demo.mp4"
                },
                {
                    title: "Pitch Video",
                    type: "media",
                    description: "Every night across high-density urban centers, independent eateries throw away perfectly good, edible surplus, losing up to 15% of their daily revenue while neighboring communities struggle with rising food costs. We are FarVent, and our mission is to turn that unavoidable food surplus into recovered operating capital through our mobile marketplace app, Save&Share.",
                    videoUrl: "videos/farvent pitch video.mp4"
                }
            ],
            technologies: ["Flutter", "Dart", "Firebase", "Mobile Development"],
            sdg: {
                number: 12,
                title: "Responsible Consumption & Production",
                description: "FarVent addresses food waste and promotes sustainable consumption patterns.",
                imgSrc: "images/sdg/12.jpg" // e.g. "images/sdg-12.png"
            }
        }
    };

    // ─────────────────────────────────────────────
    // Badge Lightbox
    // ─────────────────────────────────────────────
    const badgeLightbox    = document.getElementById('badge-lightbox');
    const badgeLightboxImg = document.getElementById('badge-lightbox-img');
    const badgeLightboxClose = document.querySelector('.badge-lightbox-close');
    let lightboxOpener = null; // track which element opened it, for focus restore

    function openBadgeLightbox(src, alt) {
        if (!badgeLightbox || !badgeLightboxImg) return;
        lightboxOpener = document.activeElement;
        badgeLightboxImg.src = src;
        badgeLightboxImg.alt = alt;
        badgeLightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        // Move focus into the lightbox close button (focus trap)
        if (badgeLightboxClose) badgeLightboxClose.focus();
    }

    function closeBadgeLightbox() {
        if (!badgeLightbox) return;
        badgeLightbox.classList.remove('open');
        document.body.style.overflow = 'auto';
        // Restore focus to opener
        if (lightboxOpener) {
            lightboxOpener.focus();
            lightboxOpener = null;
        }
    }

    // Focus trap inside lightbox: Tab/Shift+Tab only cycles within it
    if (badgeLightbox) {
        badgeLightbox.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                if (badgeLightboxClose) badgeLightboxClose.focus();
            }
        });
    }

    // Click any hero badge image to open lightbox
    document.querySelectorAll('.badge-img').forEach(img => {
        img.addEventListener('click', () => openBadgeLightbox(img.src, img.alt));
    });

    // Close on backdrop click
    if (badgeLightbox) {
        badgeLightbox.addEventListener('click', (e) => {
            if (e.target === badgeLightbox) closeBadgeLightbox();
        });
    }

    // Close on X button
    if (badgeLightboxClose) {
        badgeLightboxClose.addEventListener('click', closeBadgeLightbox);
    }

    // Certification Details Database
    const certificationDetails = {
        "aws-ai-practitioner": {
            title: "AWS Certified AI Practitioner",
            description: "Foundational certification validating broad knowledge of AI, machine learning, and generative AI concepts on AWS. Demonstrates understanding of AI/ML service capabilities, responsible AI practices, and how to apply AWS AI tools to real-world use cases. Issued November 17, 2026 — valid through November 17, 2029.",
            image: { src: "images/aws-certified-ai-practitioner.png" },
            certImage: { src: "images/aws_ai prac.png" },
            verifyUrl: "https://aws.amazon.com/verification",
            date: "November 2026",
            issuer: "Amazon Web Services (AWS)",
            bullets: [
                "Fundamentals of AI, ML, and generative AI concepts and terminology",
                "AWS AI/ML services: SageMaker, Rekognition, Comprehend, Bedrock",
                "Responsible AI: bias, fairness, explainability, and governance",
                "Practical use cases for applying AI tools in business and engineering contexts"
            ]
        },
        "aws-cloud-practitioner": {
            title: "AWS Certified Cloud Practitioner",
            description: "Validates foundational, high-level understanding of AWS Cloud services, architectural best practices, security, compliance, billing, and core cloud infrastructure operations. This industry certification demonstrates validated proficiency in cloud economics, security models, and core service categories including compute, storage, networking, and databases on AWS.",
            image: { src: "images/aws-cloud-practitioner-badge.png" },
            certImage: { src: "images/aws_cloud practitioner.png" },
            verifyUrl: "https://aws.amazon.com/verification",
            date: "November 2026",
            issuer: "Amazon Web Services (AWS)",
            bullets: [
                "Cloud computing concepts, models, and global infrastructure",
                "AWS core services: EC2, S3, RDS, Lambda, VPC",
                "Security, compliance, identity management (IAM)",
                "Cloud economics: pricing, billing, cost optimization"
            ]
        },
        "wadhwani-employability": {
            title: "Wadhwani Employability Skills — Job Ready",
            description: "Completion credential from the Wadhwani Foundation's Job Ready employability skills program. The program develops core professional competencies required for workplace readiness, including communication, problem-solving, teamwork, and career navigation — bridging the gap between academic preparation and industry expectations.",
            image: { src: "images/wadhwani completion_employability.png" },
            date: "November 2026",
            issuer: "Wadhwani Foundation",
            bullets: [
                "Professional communication and workplace etiquette",
                "Problem-solving, critical thinking, and adaptability",
                "Teamwork, collaboration, and interpersonal effectiveness",
                "Career planning, resume building, and interview readiness"
            ]
        },
        "aws-ml-nlp": {
            title: "AWS Academy Graduate — Machine Learning for NLP",
            description: "Specialized accreditation in Natural Language Processing on AWS, mastering transformer architectures (BERT, RoBERTa), text tokenization, sentiment analysis, entity extraction, and deploying scalable NLP models using Amazon SageMaker and AWS AI services.",
            image: { src: "images/aws-ml-nlp-badge.png" },
            certImage: { src: "images/aws_ml for nlp.png" },
            date: "October 2026",
            issuer: "AWS Academy (Amazon Web Services)",
            bullets: [
                "Transformer NLP architectures: BERT, RoBERTa, tokenization",
                "Sentiment analysis, entity extraction, text classification",
                "Amazon SageMaker model hosting and endpoint deployment",
                "AWS AI services: Comprehend, Textract, Translate"
            ]
        },
        "aws-cloud-foundations": {
            title: "AWS Academy Graduate — Cloud Foundations",
            description: "Academic graduate badge validating comprehensive understanding of AWS cloud infrastructure, security, identity management, and core computing services. Provides foundational knowledge aligned with AWS Certified Cloud Practitioner objectives.",
            image: { src: "images/aws-cloud-foundations-badge.png" },
            certImage: { src: "images/aws_cloud foundations.png" },
            date: "October 2026",
            issuer: "AWS Academy (Amazon Web Services)",
            bullets: [
                "Cloud computing concepts and AWS global infrastructure",
                "Core AWS services: compute, storage, database, networking",
                "AWS security fundamentals and shared responsibility model",
                "Introduction to cloud economics and billing"
            ]
        },
        "aws-ml": {
            title: "AWS Academy Graduate — ML Foundations",
            description: "Machine learning pipelines, predictive modeling, data preprocessing, and algorithm selection on AWS SageMaker. Covers supervised and unsupervised learning workflows, model training, evaluation, and deployment.",
            image: { src: "images/aws ml-badge.png" },
            certImage: { src: "images/aws_ml.png" },
            date: "April 2026",
            issuer: "AWS Academy (Amazon Web Services)",
            bullets: [
                "Machine learning pipeline design and feature engineering",
                "Supervised and unsupervised learning on AWS SageMaker",
                "Model training, evaluation, and deployment workflows",
                "Data preprocessing, bias detection, and model explainability"
            ]
        },
        "wadhwani": {
            title: "Wadhwani Foundation — Ignite Entrepreneurship",
            description: "Comprehensive startup incubation program validating venture creation, product-market fit, customer discovery, financial viability, and pitch execution for tech startups.",
            image: { src: "images/wadhwani completion_ignite.png" },
            date: "April 2026",
            issuer: "Wadhwani Entrepreneurship",
            bullets: [
                "Customer discovery, problem-solution fit, and MVP validation",
                "Business model canvas and lean startup methodology",
                "Financial projections, unit economics, and go-to-market strategy",
                "Live pitch assessment by Wadhwani Foundation evaluators"
            ]
        },
        "huawei-ai": {
            title: "Huawei ICT Academy — Overview of AI",
            description: "Certificate of Completion for the Overview of Artificial Intelligence course from Huawei ICT Academy. This certification covers fundamental AI concepts, machine learning principles, neural networks, and Huawei's AI technologies and solutions.",
            image: { src: "images/huawei cert.png" },
            date: "February 2026",
            issuer: "Huawei ICT Academy",
            bullets: [
                "Foundational AI theory: machine learning, deep learning, neural networks",
                "Computer vision and natural language processing fundamentals",
                "Huawei AI platforms and cloud-based AI tools",
                "Applied AI use cases across industry verticals"
            ]
        },
        "comptia": {
            title: "CompTIA Tech+",
            description: "CompTIA Technology+ certification validates foundational IT skills and knowledge in areas such as hardware, software, networking, and security. This certification demonstrates competence in the fundamental concepts and practices of modern information technology.",
            image: { src: "images/comptia cert.png" },
            date: "September 2025",
            issuer: "CompTIA",
            bullets: [
                "Computing hardware, components, and system assembly",
                "Operating systems installation, configuration, and troubleshooting",
                "Networking fundamentals: TCP/IP, DNS, DHCP, Wi-Fi",
                "Security concepts, threats, and basic threat mitigation"
            ]
        },
        "tesda-css": {
            title: "TESDA BSRS: Computer Systems Servicing NC II",
            description: "National Certification II credential demonstrating hands-on technical proficiency in installing, configuring, and testing computer systems, local area networks (LAN), and enterprise server environments.",
            image: { src: "" },
            date: "September 2025",
            issuer: "Technical Education and Skills Development Authority (TESDA)",
            bullets: [
                "Computer hardware assembly, disassembly, and configuration",
                "LAN installation: structured cabling, switches, and routers",
                "Server setup, OS installation, and network service configuration",
                "Hardware troubleshooting and preventive maintenance"
            ]
        },
        "java": {
            title: "IT Specialist — Java",
            description: "Certified by Certiport as an IT Specialist in Java programming fundamentals. This certification validates proficiency in Java programming concepts, object-oriented programming principles, and practical application development skills.",
            image: { src: "images/java cert.png" },
            date: "May 2024",
            issuer: "Certiport (A Pearson VUE Business)",
            bullets: [
                "Java fundamentals: variables, data types, control flow",
                "Object-oriented programming: classes, inheritance, polymorphism",
                "Exception handling, file I/O, and collections framework",
                "Algorithm logic and Java application development"
            ]
        },
        "toeic": {
            title: "TOEIC Perfect Score",
            description: "Achieved a perfect score of 990/990 on the Test of English for International Communication (TOEIC) examination administered by ETS. This certification demonstrates exceptional proficiency in English language skills for international business and academic communication.",
            image: { src: "images/Toeic.jpg" },
            date: "November 2023",
            issuer: "ETS (Educational Testing Service)",
            bullets: [
                "Perfect 990/990 score — highest attainable TOEIC score",
                "Listening comprehension: multi-speaker conversations, announcements",
                "Reading comprehension: business correspondence, analytical texts",
                "Professional English for international technical communication"
            ]
        },
        "claude-dev-foundations": {
            title: "Claude Developer Foundations",
            description: "Official certification from Anthropic validating foundational proficiency in developing applications with Claude AI. Covers the Messages API, prompt engineering best practices, tool use, and responsible AI principles — equipping developers to build reliable, production-ready AI-powered applications.",
            image: { src: "images/claude-devF.png" },
            certImage: { src: "images/claude-devF_cert.png" },
            date: "November 2026",
            issuer: "Anthropic",
            bullets: [
                "Claude Messages API: request structure, roles, and response handling",
                "Prompt engineering: system prompts, chain-of-thought, and few-shot techniques",
                "Tool use and function calling for agentic application patterns",
                "Responsible AI: safety guidelines, content policies, and ethical deployment"
            ]
        },
        "claude-associate-foundations": {
            title: "Claude Certified Associate — Foundations",
            description: "Official certification from Anthropic validating proficiency in applying Claude effectively across analysis, productivity, and operational workflows. Covers output evaluation and validation, model selection, Claude Projects and Artifacts, structured prompting, and responsible AI governance. Issued December 5, 2026 — valid through December 5, 2027.",
            image: { src: "images/claude-aoF.png" },
            certImage: { src: "images/claude-aoF_cert.png" },
            verifyUrl: "https://www.credly.com/badges/4e8b9fcc-cf8a-4dbb-8b57-238d3c528ddc",
            date: "December 2026",
            issuer: "Anthropic",
            bullets: [
                "Output evaluation & validation: verifying accuracy, completeness, and identifying hallucinations",
                "Workflow integration: designing AI-augmented processes with Claude Chat, Projects, and Artifacts",
                "Prompting & model selection: choosing across Haiku, Sonnet, and Opus for task fit",
                "Governance & responsible use: data privacy, risk mitigation, and compliance safeguards"
            ]
        }
    };

    // Experience Details Database
    const experienceDetails = {
        "icpep": {
            title: "President | ICpEP.SE - JRU Chapter",
            period: "2025 – 2026",
            org: "Institute of Computer Engineers of the Philippines, Student Edition — JRU",
            description: "Served as chapter president after serving as Secretary. Led organizational strategy, managed 8+ technical events and workshops, and represented the chapter in national ICpEP conventions and inter-chapter initiatives.",
            images: [
                { src: "images/President.jpg", alt: "ICpEP Presidency Photo" }
            ],
            bullets: [
                "Spearheaded 8+ technical seminars, workshops, and general assemblies for 100+ student members",
                "Represented JRU chapter at national ICpEP conventions and inter-chapter exhibits",
                "Managed official chapter correspondence and administrative documentation as prior Secretary",
                "Coordinated 3D printing exhibits and AI/embedded systems demonstrations",
                "Led chapter accreditation compliance and university-level student organization reporting"
            ]
        },
        "awslc": {
            title: "Finance Officer | AWSLC - JRU Chapter",
            period: "2024 – 2025",
            org: "AWS Learning Community — Jose Rizal University Chapter",
            description: "Responsible for managing and tracking the chapter's financial records, disbursement reconciliation, and budget oversight for cloud-related workshops and AWS-sponsored events.",
            images: [
                { src: "", alt: "AWSLC Finance Officer" }
            ],
            bullets: [
                "Maintained accurate financial ledgers using Google Sheets and Excel",
                "Processed and reconciled workshop budget disbursements and petty cash",
                "Coordinated with AWS Education sponsors for event funding allocations",
                "Prepared financial reports for chapter audits and university submission",
                "Supported cloud learning event logistics and member registration tracking"
            ]
        },
        "up-eeei": {
            title: "Research Assistant | UP EEEI",
            period: "2016",
            org: "University of the Philippines — Electrical & Electronics Engineering Institute",
            description: "Facilitated data acquisition and engineering technical documentation for academic research projects at the University of the Philippines EEEI laboratory, gaining early exposure to research methodology and scientific documentation standards.",
            images: [
                { src: "", alt: "UP EEEI Research" }
            ],
            bullets: [
                "Collected and organized experimental measurement data for research faculty",
                "Maintained technical documentation logs and laboratory notebooks",
                "Assisted in preparing charts, tables, and summaries for academic papers",
                "Performed equipment calibration checks and recorded instrument readings",
                "Supported laboratory operations, inventory, and research filing systems"
            ]
        }
    };

    function renderExperienceModal(experienceId) {
        // removed — showcase pane handles all experience display
    }

    function renderModalContent(projectId) {
        // removed — showcase pane handles all project display
    }

    // ─────────────────────────────────────────────
    // 5. SPLIT-PANE SHOWCASE ENGINE
    // ─────────────────────────────────────────────

    function setContent(wrapperId, html) {
        const wrapper = document.getElementById(wrapperId);
        if (!wrapper) return;
        wrapper.innerHTML = html;
        wrapper.style.animation = 'none';
        wrapper.offsetHeight; // reflow
        wrapper.style.animation = '';
    }

    // ── Project Pane ──────────────────────────────
    function renderProjectPane(projectId) {
        const p = projectDetails[projectId];
        if (!p) return;

        let sectionsHtml = '';

        p.sections.forEach(sec => {
            sectionsHtml += `<div class="pane-section">`;
            sectionsHtml += `<div class="pane-section-title">${sec.title}</div>`;

            if (sec.type === 'description') {
                sectionsHtml += `<p class="pane-text">${sec.text}</p>`;
            }
            else if (sec.type === 'buttons') {
                sectionsHtml += `<div class="pane-buttons">`;
                sec.items.forEach(item => {
                    sectionsHtml += `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="pane-btn">↗ ${item.label}</a>`;
                });
                sectionsHtml += `</div>`;
            }
            else if (sec.type === 'media') {
                if (sec.description) {
                    sectionsHtml += `<p class="pane-text">${sec.description}</p>`;
                }
                if (sec.videoUrl) {
                    sectionsHtml += `
                        <div class="pane-media-video">
                            <video controls class="pane-video" preload="metadata">
                                <source src="${sec.videoUrl}" type="video/mp4">
                                Your browser does not support the video tag.
                            </video>
                        </div>`;
                }
            }
            else if (sec.type === 'embed') {
                if (sec.description) {
                    sectionsHtml += `<p class="pane-text">${sec.description}</p>`;
                }
                if (sec.embedUrl) {
                    sectionsHtml += `
                        <div class="pane-media-video">
                            <div class="pane-video-embed">
                                <iframe src="${sec.embedUrl}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>
                            </div>
                        </div>`;
                }
            }
            else if (sec.type === 'gallery') {
                sectionsHtml += `<div class="pane-gallery">`;
                sec.images.forEach(img => {
                    if (img.src) {
                        sectionsHtml += `<img src="${img.src}" alt="${img.alt || 'Gallery'}" class="pane-gallery-img" data-lightbox-src="${img.src}">`;
                    }
                });
                sectionsHtml += `</div>`;
            }

            sectionsHtml += `</div>`;
        });

        const techTags = p.technologies.map(t => `<span class="pane-tech-tag">${t}</span>`).join('');

        const sdgHtml = (p.sdg && p.sdg.number > 0 && p.sdg.number <= 17) ? `
            <div class="pane-section">
                <div class="pane-section-title">SDG Alignment</div>
                <div class="pane-sdg-box">
                    <img src="${p.sdg.imgSrc}" alt="SDG ${p.sdg.number}" class="pane-sdg-logo${p.sdg.imgSrc ? '' : ' img-empty'}">
                    <div class="pane-sdg-info">
                        <h5>SDG ${p.sdg.number}: ${p.sdg.title}</h5>
                        <p>${p.sdg.description}</p>
                    </div>
                </div>
            </div>` : '';

        const html = `
            <div class="pane-header">
                <div class="pane-course">${p.course}</div>
                <h3 class="pane-title">${p.title}</h3>
                ${p.subtitle ? `<p class="pane-subtitle">${p.subtitle}</p>` : ''}
            </div>

            ${p.status ? `
            <div class="pane-section pane-status-box">
                <div class="pane-section-title">Current Status</div>
                <p class="pane-text" style="margin-bottom:0.5rem;">${p.status.current}</p>
                <p class="pane-text"><strong style="color:var(--accent);">Next milestone:</strong> ${p.status.nextMilestone}</p>
            </div>` : ''}

            <div class="pane-section">
                <div class="pane-section-title">Overview</div>
                <p class="pane-text">${p.description}</p>
            </div>

            ${p.contributions ? `
            <div class="pane-section">
                <div class="pane-section-title">Significance &amp; Contributions</div>
                <p class="pane-text">${p.contributions}</p>
            </div>` : ''}

            ${sectionsHtml}

            <div class="pane-section">
                <div class="pane-section-title">Technologies Used</div>
                <div class="pane-tech-tags">${techTags}</div>
            </div>

            ${sdgHtml}
        `;

        setContent('projects-pane-content', html);
        bindPaneGalleryLightbox('projects-pane-content');
    }

    // ── Experience Pane ───────────────────────────
    function renderExperiencePane(expId) {
        const e = experienceDetails[expId];
        if (!e) return;

        const hasImage = e.images && e.images[0] && e.images[0].src;
        const imgHtml = hasImage
            ? `<img src="${e.images[0].src}" alt="${e.images[0].alt || e.title}" class="pane-gallery-img" style="height:200px;width:100%;object-fit:cover;border-radius:8px;margin-bottom:1.25rem;">`
            : '';

        const bulletsHtml = e.bullets ? `
            <div class="pane-section">
                <div class="pane-section-title">Key Responsibilities</div>
                <ul class="pane-bullets">
                    ${e.bullets.map(b => `<li>${b}</li>`).join('')}
                </ul>
            </div>` : '';

        const html = `
            <div class="pane-header">
                <div class="pane-course">${e.org || ''}</div>
                <h3 class="pane-title">${e.title}</h3>
                ${e.period ? `<div class="pane-course" style="margin-top:0.35rem;opacity:0.75;">${e.period}</div>` : ''}
            </div>

            ${imgHtml}

            <div class="pane-section">
                <div class="pane-section-title">Overview</div>
                <p class="pane-text">${e.description}</p>
            </div>

            ${bulletsHtml}
        `;

        setContent('experience-pane-content', html);
    }

    // ── Certification Pane ────────────────────────
    function renderCertificationPane(certId) {
        const c = certificationDetails[certId];
        if (!c) return;

        const imgHtml = (() => {
            const hasCert  = c.certImage && c.certImage.src;
            const hasBadge = c.image && c.image.src;

            if (hasCert && hasBadge) {
                // Show certificate full-width, then badge below it
                return `
                    <div class="pane-cert-preview" style="flex-direction:column;gap:1.25rem;align-items:center;">
                        <div style="width:100%;">
                            <div class="pane-section-title" style="margin-bottom:0.6rem;">Certificate</div>
                            <img src="${c.certImage.src}" alt="${c.title} Certificate" class="pane-cert-img" style="width:100%;max-height:none;" data-lightbox-src="${c.certImage.src}">
                        </div>
                        <div style="display:flex;flex-direction:column;align-items:center;gap:0.5rem;">
                            <div class="pane-section-title" style="margin-bottom:0.3rem;text-align:center;">Badge</div>
                            <img src="${c.image.src}" alt="${c.title} Badge" class="pane-cert-img" style="max-height:160px;width:auto;" data-lightbox-src="${c.image.src}">
                        </div>
                    </div>`;
            } else if (hasCert) {
                return `<div class="pane-cert-preview">
                    <img src="${c.certImage.src}" alt="${c.title}" class="pane-cert-img" data-lightbox-src="${c.certImage.src}">
                   </div>`;
            } else if (hasBadge) {
                return `<div class="pane-cert-preview">
                    <img src="${c.image.src}" alt="${c.title}" class="pane-cert-img" data-lightbox-src="${c.image.src}">
                   </div>`;
            } else {
                return `<div class="pane-cert-preview" style="min-height:120px;opacity:0.4;font-size:0.85rem;color:var(--text-secondary);display:flex;align-items:center;justify-content:center;">
                    Certificate image not yet available
                   </div>`;
            }
        })();

        const bulletsHtml = c.bullets ? `
            <div class="pane-section">
                <div class="pane-section-title">Key Topics Covered</div>
                <ul class="pane-bullets">
                    ${c.bullets.map(b => `<li>${b}</li>`).join('')}
                </ul>
            </div>` : '';

        const verifyHtml = c.verifyUrl ? `
            <div class="pane-section">
                <div class="pane-section-title">Verification</div>
                <div class="pane-buttons">
                    <a href="${c.verifyUrl}" target="_blank" rel="noopener noreferrer" class="pane-btn">↗ Verify Credential</a>
                </div>
            </div>` : '';

        const html = `
            <div class="pane-header">
                <div class="pane-course">${c.issuer}</div>
                <h3 class="pane-title">${c.title}</h3>
                <div class="pane-course" style="margin-top:0.35rem;opacity:0.75;">Earned: ${c.date}</div>
            </div>

            ${imgHtml}

            <div class="pane-section">
                <div class="pane-section-title">About This Credential</div>
                <p class="pane-text">${c.description}</p>
            </div>

            ${bulletsHtml}
            ${verifyHtml}
        `;

        setContent('cert-pane-content', html);
        bindPaneGalleryLightbox('cert-pane-content');
    }

    // ── Gallery / cert image → badge lightbox ─────
    function bindPaneGalleryLightbox(wrapperId) {
        const wrapper = document.getElementById(wrapperId);
        if (!wrapper) return;
        wrapper.querySelectorAll('[data-lightbox-src]').forEach(el => {
            el.addEventListener('click', () => openBadgeLightbox(el.getAttribute('data-lightbox-src'), el.alt || ''));
        });
    }

    // ── Showcase initializer ──────────────────────
    function initShowcase(showcaseId, renderFn, defaultId) {
        const showcase = document.getElementById(showcaseId);
        if (!showcase) return;

        const cards = showcase.querySelectorAll('.showcase-card');
        const paneRight = showcase.querySelector('.showcase-pane-right');

        function activateCard(card) {
            cards.forEach(c => {
                c.classList.remove('active');
                c.setAttribute('aria-pressed', 'false');
            });
            card.classList.add('active');
            card.setAttribute('aria-pressed', 'true');
            renderFn(card.getAttribute('data-id'));

            // On mobile (pane is below the grid), scroll the pane into view too
            if (paneRight && window.innerWidth <= 992) {
                setTimeout(() => {
                    paneRight.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 80);
            }
        }

        cards.forEach(card => {
            card.setAttribute('aria-pressed', 'false');
            card.addEventListener('click', () => activateCard(card));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activateCard(card);
                }
            });
        });

        // Activate default
        const defaultCard = showcase.querySelector(`.showcase-card[data-id="${defaultId}"]`)
                         || cards[0];
        if (defaultCard) activateCard(defaultCard);
    }

    // ── Boot all showcases ──────────────────
    initShowcase('projects-showcase',   renderProjectPane,       'field-service-nlp');
    initShowcase('experience-showcase', renderExperiencePane,    'icpep');
    initShowcase('cert-showcase',       renderCertificationPane, 'claude-associate-foundations');

    // ─────────────────────────────────────────────
    // 5. Hero Flip Card
    // ─────────────────────────────────────────────
    const heroFlipCard = document.getElementById('heroFlipCard');
    if (heroFlipCard) {
        heroFlipCard.addEventListener('click', function(e) {
            if (e.target.closest('.flip-btn')) return;
            heroFlipCard.classList.toggle('flipped');
            const isFlipped = heroFlipCard.classList.contains('flipped');
            heroFlipCard.setAttribute('aria-label', isFlipped ? 'Flip card — click to see photo' : 'Flip card — click to see contact info');
        });
        heroFlipCard.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                heroFlipCard.click();
            }
        });
    }

    // 6. Close on Escape key (Badge Lightbox)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (badgeLightbox && badgeLightbox.classList.contains('open')) {
                closeBadgeLightbox();
            }
        }
    });

    // 7. Close mobile menu on outside tap or Escape
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('open')) {
            if (!e.target.closest('nav')) {
                navMenu.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', false);
            }
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', false);
            navToggle.focus();
        }
    });

});
