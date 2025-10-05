import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    // Navigation
    projects: "Projects",
    aboutMe: "About me",
    contact: "Contact",
    
    // Hero section
    hero1: "AI Engineer",
    hero2: "Full-Stack Developer",
    hero3: "Creative Technologist",
    
    // Work section
    selectedProjects: "Selected projects",
    
    // Manifesto section
    manifesto: "Manifesto",
    manifestoTitle: "AI Engineer",
    manifestoSubtitle: "Full-Stack Developer",
    manifestoDescription: "I am a passionate AI Engineer and Full-Stack Developer with a strong foundation in machine learning, computer vision, and modern web technologies. My journey combines technical expertise with creative problem-solving to build innovative solutions that bridge the gap between AI research and real-world applications.",
    
    // Process section
    process: "Process",
    research: "Research",
    researchDescription: "We dive deep into understanding your vision, market dynamics, and user needs. Our research phase ensures every decision is data-driven and strategically sound.",
    design: "Design",
    designDescription: "Crafting experiences that resonate. Our design process balances aesthetic appeal with functional excellence, creating solutions that users love and remember.",
    
    // Marquee
    marqueeText: "Combining creativity and problem solving skills",
    
    // Footer
    contactTitle: "Any Inquiries?",
    contactSubtitle: "I'd love to hear from you",
    
    // Project overlays
    logicallOverlay: "ML/Computer Vision",
    financeOverlay: "Full-Stack + ML",
    portfolioOverlay: "Front-end + UI/UX",
    stockOverlay: "ML + Deep Learning",
    
    // Project pages
    backButton: "Back",
    projectOverview: "Project Overview",
    technologiesUsed: "Technologies Used",
    keyFeatures: "Key Features",
    sourceCode: "Source Code & Documentation",
    viewGitHub: "View GitHub Repository",
    viewSourceCode: "View Source Code on GitHub",
    projectDetails: "Project Details",
    type: "Type",
    repository: "GitHub Repository",
    repositoryStatus: "Repository Status",
    publicRepo: "Public repository with complete source code",
    
    // Logicall Project Content
    logicallTitle: "Logicall Package Tracking",
    logicallDescription: "Tracking boxes, products and their barcodes using on-site cameras. Designed for Logicall (https://logicall.com) through Fontys ICT.",
    logicallOverview: "A group project for tracking boxes, products and their barcodes using on-site cameras. Designed for Logicall through Fontys ICT.",
    logicallAssignment: "Assignment",
    logicallAssignmentText: "Logicall receives over 150,000 \"uncontrolled\" returns per month. These boxes need to be unpacked and registered within 2 days of being received. A manual approach would require a significant amount of resources, such as time and labor. Our assignment is to automate this process. First, the boxes are scanned, then opened, and the items inside are placed on a conveyor belt. Next, the items pass under cameras, which capture their barcodes for identification. Our goal is to link each box to the items it contained and record those items in a database.",
    logicallSolution: "Our Solution",
    logicallSolutionText: "We visited the company grounds to collect data by recording videos of the unpacking process. Afterwards, we extracted frames from the videos and annotated them using Roboflow to create a labeled dataset. Using this dataset, we trained a custom YOLO model to detect boxes and products and connect each box to the item it contains. Additionally, we incorporated a pre-trained COCO model for person detection to ensure accurate distinction between the objects each person is interacting with. After linking each box to its items, we scan each item's barcode. Our solution works with both the collected data and real-time input. After the barcode detection is complete, we save the data into a CSV file.",
    
    // Finance Project Content
    financeTitle: "FINANCE MERN APP",
    financeDescription: "Dashboard App (MERN + Machine Learning)",
    financeOverview: "A full-stack finance dashboard application with machine learning predictions for revenue and expenses. Built using the MERN stack (MongoDB, Express, React + TypeScript, Node.js) and modern frontend tooling. Features interactive dashboards, ML-powered forecasting, and comprehensive data visualization.",
    financeTechStack: "Tech Stack",
    financeFrontend: "Frontend:",
    financeFrontendTech: "React + TypeScript, Vite, Tailwind CSS, Chart.js, React Router",
    financeBackend: "Backend:",
    financeBackendTech: "Node.js, Express.js, MongoDB, Mongoose, JWT Authentication",
    financeML: "Machine Learning:",
    financeMLTech: "Python, scikit-learn, pandas, numpy for predictive analytics",
    financeFeatures: "Key Features",
    financeFeaturesList: "• Interactive finance dashboard with KPIs\n• Machine learning revenue/expense predictions\n• Real-time data visualization with charts\n• User authentication and secure data handling\n• Responsive design for all devices\n• RESTful API architecture\n• Data export capabilities",
    financeMLIntegration: "Machine Learning Integration",
    financeMLText: "The application includes Python-based machine learning models for predicting future revenue and expenses based on historical data. These predictions help users make informed financial decisions and plan for the future.",
    
    // Portfolio Project Content
    portfolioTitle: "Designer Portfolio Project",
    portfolioDescription: "Portfolio for semester 3 at Fontys - ViteJS, React, GSAP, Customease",
    portfolioOverview: "A complete portfolio redesign and rebuild from scratch using modern web technologies. Built with ViteJS, React, GSAP, and Customease plugin to create an engaging, interactive portfolio experience. Features smooth animations, responsive design, and a clean, modern aesthetic.",
    portfolioDesignProcess: "Design Process & Iterations",
    portfolioDesignText: "Complete design workflow documentation from initial concept to final implementation, including feedback integration and iterative improvements.",
    portfolioInspirations: "Inspirations & Brand Development",
    portfolioInspirationsText: "Research and brand guide creation to establish a distinctive visual identity and user experience.",
    portfolioPrototype: "Refined Prototype",
    portfolioPrototypeText: "High-fidelity design iteration incorporating all feedback and brand guidelines.",
    portfolioComparison: "Prototype vs. Final Implementation",
    portfolioComparisonText: "Side-by-side comparison showing the evolution from design concept to fully functional website.",
    portfolioTech: "Technologies Used",
    portfolioTechList: "Frontend Framework: ViteJS for fast development and build processes\nAnimation Library: GSAP for smooth, professional animations\nPlugin Integration: Customease for enhanced animation control\nDesign Tool: Figma for prototyping and design iteration\nVersion Control: Git for project management and collaboration",
    portfolioFeatures: "Key Features",
    portfolioFeaturesList: "• Responsive design that works on all devices\n• Smooth GSAP animations and transitions\n• Modern, clean aesthetic with professional typography\n• Interactive elements and hover effects\n• Optimized performance with ViteJS\n• Cross-browser compatibility\n• SEO-friendly structure",
    
    // Stock Prediction Project Content
    stockTitle: "Stock Trend Prediction: ML & LSTM Forecasting",
    stockDescription: "End-to-end stock price forecasting using Google (GOOG) historical data with ML baselines and LSTM deep learning model",
    stockOverview: "End-to-end stock price forecasting using Google (GOOG) historical data. This project explores machine learning baselines and a deep learning LSTM sequence model for predicting stock prices, with full exploratory data analysis (EDA), feature engineering, and clear comparisons. Educational purposes only and not financial advice.",
    stockHighlights: "Project Highlights",
    stockHighlightsList: "Data Source: Yahoo Finance (GOOG, 2015–2025)\nEDA: Seasonal trends, volatility analysis, high-volume days, outliers, and heatmaps\nFeatures: Moving Averages (SMA, EMA), volatility, seasonal breakdowns\nML Baselines: Linear Regression, Random Forest (scikit-learn)\nDL Model: Multi-layer LSTM for sequential learning (TensorFlow/Keras)\nResults: Side-by-side comparison of actual vs predicted prices\nReproducibility: Data cached locally, fixed splits, model saved",
    stockEDA: "Exploratory Data Analysis (EDA)",
    stockEDAText: "Comprehensive analysis of Google stock data from 2015-2025, including seasonal trend analysis, volatility patterns, high-volume day identification, and outlier detection. The EDA revealed key insights about market behavior, seasonal patterns, and volume-price relationships that informed the feature engineering process.",
    stockFeatures: "Feature Engineering",
    stockFeaturesList: "Moving Averages: Simple Moving Averages (SMA) and Exponential Moving Averages (EMA) for trend identification\nVolatility Measures: 30-day rolling volatility to capture market risk\nSeasonal Features: Monthly and seasonal breakdowns for pattern recognition\nVolume Analysis: High-volume day flags and volume-price relationships\nTechnical Indicators: Price momentum and trend strength metrics",
    stockML: "Machine Learning Approach",
    stockMLList: "Baseline Models: Linear Regression and Random Forest for comparison\nDeep Learning Model: Multi-layer LSTM with dropout regularization\nData Preparation: 100-day sequence windows for temporal learning\nScaling: MinMaxScaler for normalized input features\nTraining Split: 70% training, 30% testing with temporal integrity\nEvaluation: MSE and R² metrics with visual comparisons",
    stockLSTM: "LSTM Model Architecture",
    stockLSTMList: "Architecture: 4-layer stacked LSTM with dropout regularization\nLayers: 50 → 60 → 80 → 120 units with increasing complexity\nDropout: 0.2, 0.3, 0.4, 0.5 for overfitting prevention\nActivation: ReLU for non-linear pattern learning\nOutput: Dense layer for price prediction\nTraining: Adam optimizer with 50 epochs\nTotal Parameters: 178,761 trainable parameters",
    stockResults: "Results & Performance",
    stockResultsList: "Linear Regression: MSE: 3.76, R²: 0.998 - Basic baseline performance\nRandom Forest: MSE: 3.73, R²: 0.998 - Slight improvement over linear\nLSTM Model: Significantly better pattern recognition and trend following\nKey Insights: LSTM successfully captured temporal dependencies and market patterns\nVisualization: Clear comparison between actual and predicted prices\nModel Persistence: Saved model for future predictions and analysis",
    stockTech: "Technologies Used",
    stockTechList: "Data Processing: Pandas, NumPy for data manipulation and analysis\nVisualization: Matplotlib, Seaborn, Plotly for comprehensive data visualization\nMachine Learning: Scikit-learn for baseline models (Linear Regression, Random Forest)\nDeep Learning: TensorFlow/Keras for LSTM neural network implementation\nData Source: Yahoo Finance API (yfinance) for real-time stock data\nDevelopment: Jupyter Notebook for interactive analysis and documentation",
  },
  
  nl: {
    // Navigation
    projects: "Projecten",
    aboutMe: "Over mij",
    contact: "Contact",
    
    // Hero section
    hero1: "AI Engineer",
    hero2: "Full-Stack Ontwikkelaar",
    hero3: "Creatieve Technoloog",
    
    // Work section
    selectedProjects: "Geselecteerde projecten",
    
    // Manifesto section
    manifesto: "Manifest",
    manifestoTitle: "AI Engineer",
    manifestoSubtitle: "Full-Stack Ontwikkelaar",
    manifestoDescription: "Ik ben een gepassioneerde AI Engineer en Full-Stack Ontwikkelaar met een sterke basis in machine learning, computer vision en moderne webtechnologieën. Mijn reis combineert technische expertise met creatief probleemoplossen om innovatieve oplossingen te bouwen die de kloof tussen AI-onderzoek en real-world toepassingen overbruggen.",
    
    // Process section
    process: "Proces",
    research: "Onderzoek",
    researchDescription: "We duiken diep in het begrijpen van jouw visie, marktdynamiek en gebruikersbehoeften. Onze onderzoeksfase zorgt ervoor dat elke beslissing data-gedreven en strategisch verantwoord is.",
    design: "Ontwerp",
    designDescription: "Het creëren van ervaringen die resoneren. Ons ontwerpproces balanceert esthetische aantrekkingskracht met functionele excellentie, waardoor oplossingen ontstaan waar gebruikers van houden en die ze onthouden.",
    
    // Marquee
    marqueeText: "Creativiteit en probleemoplossende vaardigheden combineren",
    
    // Footer
    contactTitle: "Vragen?",
    contactSubtitle: "Ik hoor graag van je",
    
    // Project overlays
    logicallOverlay: "ML/Computer Vision",
    financeOverlay: "Full-Stack + ML",
    portfolioOverlay: "Front-end + UI/UX",
    stockOverlay: "ML + Deep Learning",
    
    // Project pages
    backButton: "Terug",
    projectOverview: "Project Overzicht",
    technologiesUsed: "Gebruikte Technologieën",
    keyFeatures: "Belangrijkste Functies",
    sourceCode: "Broncode & Documentatie",
    viewGitHub: "Bekijk GitHub Repository",
    viewSourceCode: "Bekijk Broncode op GitHub",
    projectDetails: "Project Details",
    type: "Type",
    repository: "GitHub Repository",
    repositoryStatus: "Repository Status",
    publicRepo: "Openbare repository met complete broncode",
    
    // Logicall Project Content
    logicallTitle: "Logicall Pakket Tracking",
    logicallDescription: "Tracking van dozen, producten en hun barcodes met behulp van on-site camera's. Ontworpen voor Logicall (https://logicall.com) via Fontys ICT.",
    logicallOverview: "Een groepsproject voor het volgen van dozen, producten en hun barcodes met behulp van on-site camera's. Ontworpen voor Logicall via Fontys ICT.",
    logicallAssignment: "Opdracht",
    logicallAssignmentText: "Logicall ontvangt meer dan 150.000 \"ongecontroleerde\" retouren per maand. Deze dozen moeten binnen 2 dagen na ontvangst worden uitgepakt en geregistreerd. Een handmatige aanpak zou een aanzienlijke hoeveelheid middelen vereisen, zoals tijd en arbeid. Onze opdracht is om dit proces te automatiseren. Eerst worden de dozen gescand, dan geopend, en de items erin worden op een transportband geplaatst. Vervolgens passeren de items onder camera's, die hun barcodes vastleggen voor identificatie. Ons doel is om elke doos te koppelen aan de items die deze bevatte en die items in een database vast te leggen.",
    logicallSolution: "Onze Oplossing",
    logicallSolutionText: "We bezochten het bedrijfsterrein om data te verzamelen door video's op te nemen van het uitpakproces. Daarna extraheerden we frames uit de video's en annoteerden ze met Roboflow om een gelabelde dataset te maken. Met deze dataset trainden we een aangepast YOLO-model om dozen en producten te detecteren en elke doos te koppelen aan het item dat deze bevat. Daarnaast hebben we een vooraf getraind COCO-model geïntegreerd voor persoonsdetectie om nauwkeurige onderscheiding te waarborgen tussen de objecten waarmee elke persoon interacteert. Na het koppelen van elke doos aan zijn items, scannen we de barcode van elk item. Onze oplossing werkt zowel met de verzamelde data als real-time input. Na voltooiing van de barcodedetectie slaan we de data op in een CSV-bestand.",
    
    // Finance Project Content
    financeTitle: "FINANCE MERN APP",
    financeDescription: "Dashboard App (MERN + Machine Learning)",
    financeOverview: "Een full-stack financiële dashboard applicatie met machine learning voorspellingen voor inkomsten en uitgaven. Gebouwd met de MERN stack (MongoDB, Express, React + TypeScript, Node.js) en moderne frontend tooling. Bevat interactieve dashboards, ML-aangedreven forecasting en uitgebreide data visualisatie.",
    financeTechStack: "Tech Stack",
    financeFrontend: "Frontend:",
    financeFrontendTech: "React + TypeScript, Vite, Tailwind CSS, Chart.js, React Router",
    financeBackend: "Backend:",
    financeBackendTech: "Node.js, Express.js, MongoDB, Mongoose, JWT Authenticatie",
    financeML: "Machine Learning:",
    financeMLTech: "Python, scikit-learn, pandas, numpy voor voorspellende analyses",
    financeFeatures: "Belangrijkste Functies",
    financeFeaturesList: "• Interactief financieel dashboard met KPI's\n• Machine learning inkomsten/uitgaven voorspellingen\n• Real-time data visualisatie met grafieken\n• Gebruikersauthenticatie en veilige dataverwerking\n• Responsief ontwerp voor alle apparaten\n• RESTful API architectuur\n• Data export mogelijkheden",
    financeMLIntegration: "Machine Learning Integratie",
    financeMLText: "De applicatie bevat Python-gebaseerde machine learning modellen voor het voorspellen van toekomstige inkomsten en uitgaven op basis van historische data. Deze voorspellingen helpen gebruikers weloverwogen financiële beslissingen te nemen en voor de toekomst te plannen.",
    
    // Portfolio Project Content
    portfolioTitle: "Designer Portfolio Project",
    portfolioDescription: "Portfolio voor semester 3 bij Fontys - ViteJS, React, GSAP, Customease",
    portfolioOverview: "Een complete portfolio herontwerp en herbouw vanaf nul met moderne webtechnologieën. Gebouwd met ViteJS, React, GSAP en Customease plugin om een boeiende, interactieve portfolio ervaring te creëren. Bevat vloeiende animaties, responsief ontwerp en een schone, moderne esthetiek.",
    portfolioDesignProcess: "Ontwerpproces & Iteraties",
    portfolioDesignText: "Volledige documentatie van het ontwerpworkflow van initieel concept tot finale implementatie, inclusief feedback integratie en iteratieve verbeteringen.",
    portfolioInspirations: "Inspiraties & Merkontwikkeling",
    portfolioInspirationsText: "Onderzoek en merkhandleiding creatie om een onderscheidende visuele identiteit en gebruikerservaring vast te stellen.",
    portfolioPrototype: "Verfijnd Prototype",
    portfolioPrototypeText: "Hoge kwaliteit ontwerp iteratie die alle feedback en merkrichtlijnen integreert.",
    portfolioComparison: "Prototype vs. Finale Implementatie",
    portfolioComparisonText: "Naast elkaar vergelijking die de evolutie van ontwerpconcept naar volledig functionele website toont.",
    portfolioTech: "Gebruikte Technologieën",
    portfolioTechList: "Frontend Framework: ViteJS voor snelle ontwikkeling en build processen\nAnimatie Bibliotheek: GSAP voor vloeiende, professionele animaties\nPlugin Integratie: Customease voor verbeterde animatie controle\nOntwerp Tool: Figma voor prototyping en ontwerp iteratie\nVersie Controle: Git voor project management en samenwerking",
    portfolioFeatures: "Belangrijkste Functies",
    portfolioFeaturesList: "• Responsief ontwerp dat op alle apparaten werkt\n• Vloeiende GSAP animaties en overgangen\n• Moderne, schone esthetiek met professionele typografie\n• Interactieve elementen en hover effecten\n• Geoptimaliseerde prestaties met ViteJS\n• Cross-browser compatibiliteit\n• SEO-vriendelijke structuur",
    
    // Stock Prediction Project Content
    stockTitle: "Aandelen Trend Voorspelling: ML & LSTM Forecasting",
    stockDescription: "End-to-end aandelenprijs voorspelling met Google (GOOG) historische data met ML baselines en LSTM deep learning model",
    stockOverview: "End-to-end aandelenprijs voorspelling met Google (GOOG) historische data. Dit project onderzoekt machine learning baselines en een deep learning LSTM sequentie model voor het voorspellen van aandelenprijzen, met volledige verkennende data analyse (EDA), feature engineering en duidelijke vergelijkingen. Alleen voor educatieve doeleinden en geen financieel advies.",
    stockHighlights: "Project Hoogtepunten",
    stockHighlightsList: "Data Bron: Yahoo Finance (GOOG, 2015–2025)\nEDA: Seizoensgebonden trends, volatiliteit analyse, hoge volume dagen, uitschieters en heatmaps\nFeatures: Moving Averages (SMA, EMA), volatiliteit, seizoensgebonden opdelingen\nML Baselines: Lineaire Regressie, Random Forest (scikit-learn)\nDL Model: Multi-layer LSTM voor sequentiële learning (TensorFlow/Keras)\nResultaten: Naast elkaar vergelijking van werkelijke vs voorspelde prijzen\nReproduceerbaarheid: Data lokaal gecached, vaste splits, model opgeslagen",
    stockEDA: "Verkennende Data Analyse (EDA)",
    stockEDAText: "Uitgebreide analyse van Google aandelen data van 2015-2025, inclusief seizoensgebonden trend analyse, volatiliteit patronen, hoge volume dag identificatie en uitschieter detectie. De EDA onthulde belangrijke inzichten over marktgedrag, seizoensgebonden patronen en volume-prijs relaties die het feature engineering proces informeerde.",
    stockFeatures: "Feature Engineering",
    stockFeaturesList: "Moving Averages: Simple Moving Averages (SMA) en Exponential Moving Averages (EMA) voor trend identificatie\nVolatiliteit Metingen: 30-dagen rollende volatiliteit om marktrisico vast te leggen\nSeizoensgebonden Features: Maandelijkse en seizoensgebonden opdelingen voor patroonherkenning\nVolume Analyse: Hoge volume dag vlaggen en volume-prijs relaties\nTechnische Indicatoren: Prijs momentum en trend sterkte metrics",
    stockML: "Machine Learning Aanpak",
    stockMLList: "Baseline Modellen: Lineaire Regressie en Random Forest voor vergelijking\nDeep Learning Model: Multi-layer LSTM met dropout regularisatie\nData Voorbereiding: 100-dagen sequentie vensters voor temporele learning\nSchaal: MinMaxScaler voor genormaliseerde input features\nTraining Split: 70% training, 30% testing met temporele integriteit\nEvaluatie: MSE en R² metrics met visuele vergelijkingen",
    stockLSTM: "LSTM Model Architectuur",
    stockLSTMList: "Architectuur: 4-layer gestapelde LSTM met dropout regularisatie\nLagen: 50 → 60 → 80 → 120 units met toenemende complexiteit\nDropout: 0.2, 0.3, 0.4, 0.5 voor overfitting preventie\nActivatie: ReLU voor niet-lineaire patroon learning\nOutput: Dense layer voor prijs voorspelling\nTraining: Adam optimizer met 50 epochs\nTotale Parameters: 178,761 trainbare parameters",
    stockResults: "Resultaten & Prestaties",
    stockResultsList: "Lineaire Regressie: MSE: 3.76, R²: 0.998 - Basis baseline prestaties\nRandom Forest: MSE: 3.73, R²: 0.998 - Lichte verbetering over lineair\nLSTM Model: Aanzienlijk betere patroonherkenning en trend volging\nBelangrijke Inzichten: LSTM heeft succesvol temporele afhankelijkheden en marktpatronen vastgelegd\nVisualisatie: Duidelijke vergelijking tussen werkelijke en voorspelde prijzen\nModel Persistentie: Opgeslagen model voor toekomstige voorspellingen en analyse",
    stockTech: "Gebruikte Technologieën",
    stockTechList: "Data Verwerking: Pandas, NumPy voor data manipulatie en analyse\nVisualisatie: Matplotlib, Seaborn, Plotly voor uitgebreide data visualisatie\nMachine Learning: Scikit-learn voor baseline modellen (Lineaire Regressie, Random Forest)\nDeep Learning: TensorFlow/Keras voor LSTM neurale netwerk implementatie\nData Bron: Yahoo Finance API (yfinance) voor real-time aandelen data\nOntwikkeling: Jupyter Notebook voor interactieve analyse en documentatie",
  },
  
  jp: {
    // Navigation
    projects: "プロジェクト",
    aboutMe: "私について",
    contact: "お問い合わせ",
    
    // Hero section
    hero1: "AIエンジニア",
    hero2: "フルスタック開発者",
    hero3: "クリエイティブテクノロジスト",
    
    // Work section
    selectedProjects: "選ばれたプロジェクト",
    
    // Manifesto section
    manifesto: "マニフェスト",
    manifestoTitle: "AIエンジニア",
    manifestoSubtitle: "フルスタック開発者",
    manifestoDescription: "私は機械学習、コンピュータビジョン、モダンなWeb技術に強い基盤を持つ情熱的なAIエンジニア兼フルスタック開発者です。私の旅路は、技術的専門知識と創造的な問題解決を組み合わせ、AI研究と実世界のアプリケーションの間のギャップを埋める革新的なソリューションを構築します。",
    
    // Process section
    process: "プロセス",
    research: "リサーチ",
    researchDescription: "あなたのビジョン、市場動向、ユーザーニーズを深く理解することに取り組みます。私たちのリサーチフェーズは、すべての決定がデータ駆動で戦略的に健全であることを保証します。",
    design: "デザイン",
    designDescription: "共感を呼ぶ体験を創造します。私たちのデザインプロセスは、美的魅力と機能的な優秀性のバランスを取り、ユーザーが愛し記憶に残るソリューションを作り出します。",
    
    // Marquee
    marqueeText: "創造性と問題解決スキルの組み合わせ",
    
    // Footer
    contactTitle: "お問い合わせは？",
    contactSubtitle: "お気軽にご連絡ください",
    
    // Project overlays
    logicallOverlay: "ML/コンピュータビジョン",
    financeOverlay: "フルスタック + ML",
    portfolioOverlay: "フロントエンド + UI/UX",
    stockOverlay: "ML + ディープラーニング",
    
    // Project pages
    backButton: "戻る",
    projectOverview: "プロジェクト概要",
    technologiesUsed: "使用技術",
    keyFeatures: "主要機能",
    sourceCode: "ソースコード & ドキュメント",
    viewGitHub: "GitHubリポジトリを見る",
    viewSourceCode: "GitHubでソースコードを見る",
    projectDetails: "プロジェクト詳細",
    type: "タイプ",
    repository: "GitHubリポジトリ",
    repositoryStatus: "リポジトリステータス",
    publicRepo: "完全なソースコードを含む公開リポジトリ",
    
    // Logicall Project Content
    logicallTitle: "Logicallパッケージ追跡",
    logicallDescription: "オンサイトカメラを使用した箱、製品、バーコードの追跡。Fontys ICTを通じてLogicall（https://logicall.com）向けに設計。",
    logicallOverview: "オンサイトカメラを使用した箱、製品、バーコードの追跡のためのグループプロジェクト。Fontys ICTを通じてLogicall向けに設計。",
    logicallAssignment: "課題",
    logicallAssignmentText: "Logicallは月に15万件以上の「制御されていない」返品を受け取っています。これらの箱は受領後2日以内に開梱・登録する必要があります。手動アプローチでは、時間と労働力など、かなりのリソースが必要になります。私たちの課題は、このプロセスを自動化することです。まず箱をスキャンし、開梱して、中のアイテムをコンベアベルトに配置します。次に、アイテムがカメラの下を通過し、識別のためにバーコードをキャプチャします。私たちの目標は、各箱をそれが含んでいたアイテムにリンクし、それらのアイテムをデータベースに記録することです。",
    logicallSolution: "私たちのソリューション",
    logicallSolutionText: "開梱プロセスのビデオを録画してデータを収集するために会社の敷地を訪問しました。その後、ビデオからフレームを抽出し、Roboflowを使用してアノテーションを行い、ラベル付きデータセットを作成しました。このデータセットを使用して、箱と製品を検出し、各箱をそれが含むアイテムに接続するカスタムYOLOモデルを訓練しました。さらに、各人が相互作用しているオブジェクト間の正確な区別を確保するために、事前訓練されたCOCOモデルを人物検出に組み込みました。各箱をそのアイテムにリンクした後、各アイテムのバーコードをスキャンします。私たちのソリューションは、収集されたデータとリアルタイム入力の両方で動作します。バーコード検出が完了した後、データをCSVファイルに保存します。",
    
    // Finance Project Content
    financeTitle: "FINANCE MERN APP",
    financeDescription: "ダッシュボードアプリ（MERN + 機械学習）",
    financeOverview: "収益と支出の機械学習予測を備えたフルスタック金融ダッシュボードアプリケーション。MERNスタック（MongoDB、Express、React + TypeScript、Node.js）とモダンなフロントエンドツールを使用して構築。インタラクティブなダッシュボード、ML駆動の予測、包括的なデータ可視化を特徴とします。",
    financeTechStack: "技術スタック",
    financeFrontend: "フロントエンド：",
    financeFrontendTech: "React + TypeScript、Vite、Tailwind CSS、Chart.js、React Router",
    financeBackend: "バックエンド：",
    financeBackendTech: "Node.js、Express.js、MongoDB、Mongoose、JWT認証",
    financeML: "機械学習：",
    financeMLTech: "予測分析用のPython、scikit-learn、pandas、numpy",
    financeFeatures: "主要機能",
    financeFeaturesList: "• KPI付きインタラクティブ金融ダッシュボード\n• 機械学習収益/支出予測\n• チャート付きリアルタイムデータ可視化\n• ユーザー認証と安全なデータ処理\n• 全デバイス対応のレスポンシブデザイン\n• RESTful APIアーキテクチャ\n• データエクスポート機能",
    financeMLIntegration: "機械学習統合",
    financeMLText: "アプリケーションには、履歴データに基づいて将来の収益と支出を予測するPythonベースの機械学習モデルが含まれています。これらの予測は、ユーザーが情報に基づいた財務決定を行い、将来を計画するのに役立ちます。",
    
    // Portfolio Project Content
    portfolioTitle: "デザイナーポートフォリオプロジェクト",
    portfolioDescription: "Fontysのセメスター3用ポートフォリオ - ViteJS、React、GSAP、Customease",
    portfolioOverview: "モダンなWeb技術を使用した完全なポートフォリオの再設計とゼロからの再構築。魅力的でインタラクティブなポートフォリオ体験を作成するためにViteJS、React、GSAP、Customeaseプラグインで構築。スムーズなアニメーション、レスポンシブデザイン、クリーンでモダンな美学を特徴とします。",
    portfolioDesignProcess: "デザインプロセス & イテレーション",
    portfolioDesignText: "初期概念から最終実装までの完全なデザインワークフローのドキュメント化、フィードバック統合と反復的改善を含む。",
    portfolioInspirations: "インスピレーション & ブランド開発",
    portfolioInspirationsText: "独特の視覚的アイデンティティとユーザー体験を確立するための研究とブランドガイドの作成。",
    portfolioPrototype: "改良されたプロトタイプ",
    portfolioPrototypeText: "すべてのフィードバックとブランドガイドラインを組み込んだ高品質デザインイテレーション。",
    portfolioComparison: "プロトタイプ vs. 最終実装",
    portfolioComparisonText: "デザインコンセプトから完全に機能するWebサイトへの進化を示す並列比較。",
    portfolioTech: "使用技術",
    portfolioTechList: "フロントエンドフレームワーク：高速開発とビルドプロセスのためのViteJS\nアニメーションライブラリ：スムーズでプロフェッショナルなアニメーションのためのGSAP\nプラグイン統合：強化されたアニメーション制御のためのCustomease\nデザインツール：プロトタイピングとデザインイテレーションのためのFigma\nバージョン管理：プロジェクト管理とコラボレーションのためのGit",
    portfolioFeatures: "主要機能",
    portfolioFeaturesList: "• 全デバイスで動作するレスポンシブデザイン\n• スムーズなGSAPアニメーションとトランジション\n• プロフェッショナルなタイポグラフィを備えたモダンでクリーンな美学\n• インタラクティブ要素とホバー効果\n• ViteJSによる最適化されたパフォーマンス\n• クロスブラウザ互換性\n• SEOフレンドリーな構造",
    
    // Stock Prediction Project Content
    stockTitle: "株価トレンド予測：ML & LSTM予測",
    stockDescription: "Google（GOOG）履歴データを使用したMLベースラインとLSTM深層学習モデルによるエンドツーエンド株価予測",
    stockOverview: "Google（GOOG）履歴データを使用したエンドツーエンド株価予測。このプロジェクトは、完全な探索的データ分析（EDA）、特徴エンジニアリング、明確な比較を備えた株価予測のための機械学習ベースラインと深層学習LSTMシーケンスモデルを探求します。教育目的のみで、金融アドバイスではありません。",
    stockHighlights: "プロジェクトのハイライト",
    stockHighlightsList: "データソース：Yahoo Finance（GOOG、2015–2025）\nEDA：季節トレンド、ボラティリティ分析、高ボリューム日、外れ値、ヒートマップ\n特徴：移動平均（SMA、EMA）、ボラティリティ、季節分解\nMLベースライン：線形回帰、ランダムフォレスト（scikit-learn）\nDLモデル：シーケンシャル学習のためのマルチレイヤーLSTM（TensorFlow/Keras）\n結果：実際の価格と予測価格の並列比較\n再現性：データをローカルにキャッシュ、固定分割、モデル保存",
    stockEDA: "探索的データ分析（EDA）",
    stockEDAText: "2015-2025年のGoogle株価データの包括的分析、季節トレンド分析、ボラティリティパターン、高ボリューム日識別、外れ値検出を含む。EDAは、特徴エンジニアリングプロセスに情報を提供した市場行動、季節パターン、ボリューム価格関係についての重要な洞察を明らかにしました。",
    stockFeatures: "特徴エンジニアリング",
    stockFeaturesList: "移動平均：トレンド識別のための単純移動平均（SMA）と指数移動平均（EMA）\nボラティリティ測定：市場リスクを捉えるための30日ローリングボラティリティ\n季節特徴：パターン認識のための月次・季節分解\nボリューム分析：高ボリューム日フラグとボリューム価格関係\nテクニカル指標：価格モメンタムとトレンド強度メトリクス",
    stockML: "機械学習アプローチ",
    stockMLList: "ベースラインモデル：比較のための線形回帰とランダムフォレスト\n深層学習モデル：ドロップアウト正則化を備えたマルチレイヤーLSTM\nデータ準備：時間的学習のための100日シーケンスウィンドウ\nスケーリング：正規化された入力特徴のためのMinMaxScaler\n訓練分割：時間的整合性を備えた70%訓練、30%テスト\n評価：視覚的比較を備えたMSEとR²メトリクス",
    stockLSTM: "LSTMモデルアーキテクチャ",
    stockLSTMList: "アーキテクチャ：ドロップアウト正則化を備えた4層スタックLSTM\n層：複雑さが増す50 → 60 → 80 → 120ユニット\nドロップアウト：過学習防止のための0.2、0.3、0.4、0.5\n活性化：非線形パターン学習のためのReLU\n出力：価格予測のためのDense層\n訓練：50エポックのAdamオプティマイザー\n総パラメータ：178,761の訓練可能パラメータ",
    stockResults: "結果 & パフォーマンス",
    stockResultsList: "線形回帰：MSE: 3.76、R²: 0.998 - 基本的なベースラインパフォーマンス\nランダムフォレスト：MSE: 3.73、R²: 0.998 - 線形に対するわずかな改善\nLSTMモデル：大幅に優れたパターン認識とトレンド追従\n重要な洞察：LSTMは時間的依存性と市場パターンを首尾よく捉えました\n可視化：実際の価格と予測価格の明確な比較\nモデル永続化：将来の予測と分析のための保存されたモデル",
    stockTech: "使用技術",
    stockTechList: "データ処理：データ操作と分析のためのPandas、NumPy\n可視化：包括的なデータ可視化のためのMatplotlib、Seaborn、Plotly\n機械学習：ベースラインモデルのためのScikit-learn（線形回帰、ランダムフォレスト）\n深層学習：LSTMニューラルネットワーク実装のためのTensorFlow/Keras\nデータソース：リアルタイム株価データのためのYahoo Finance API（yfinance）\n開発：インタラクティブ分析とドキュメントのためのJupyter Notebook",
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (newLanguage) => {
    if (translations[newLanguage]) {
      setLanguage(newLanguage);
      localStorage.setItem('portfolio-language', newLanguage);
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
