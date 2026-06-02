/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { jsPDF } from 'jspdf';
import { PERSONAL_INFO, EDUCATION_LIST, EXPERIENCES, PROJECTS, SKILL_GROUPS, CERTIFICATIONS } from '../data';

export interface ResumePdfOptions {
  focus?: 'ai' | 'fullstack' | 'cv' | 'default';
  theme?: 'blue' | 'charcoal' | 'sepia';
}

export function generateResumePdf(options: ResumePdfOptions = {}): void {
  const { focus = 'default', theme = 'blue' } = options;

  // Create jsPDF document (A4, portrait, millimeters)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 15;
  const contentWidth = pageWidth - (margin * 2);

  let y = 18; // Start cursor position

  // Theme Palette Selection
  let colors = {
    primaryText: [10, 47, 95],     // Deep Navy
    accentLine: [40, 116, 201],     // Bright Blue Accent
    subHeaders: [15, 60, 120],      // Slate Royal
    mutedText: [80, 80, 80],        // Moderate Gray
    certBadge: [80, 120, 190],      // Light slate blue
  };

  if (theme === 'charcoal') {
    colors = {
      primaryText: [24, 24, 27],    // Darkest Charcoal
      accentLine: [75, 75, 80],     // Neutral Gray
      subHeaders: [45, 45, 48],     // Midnight Slate
      mutedText: [90, 90, 95],      // Tech Muted Gray
      certBadge: [110, 110, 115],   // Cool Gray
    };
  } else if (theme === 'sepia') {
    colors = {
      primaryText: [54, 38, 23],    // Creamy Espresso
      accentLine: [135, 90, 50],    // Rich Bronze Accent
      subHeaders: [92, 64, 40],     // Terracotta/Clay
      mutedText: [100, 88, 78],     // Warm Soft Gray
      certBadge: [160, 110, 75],    // Ochre
    };
  }

  // Focus-aware Dynamic Summaries
  let summaryText = PERSONAL_INFO.summary;
  if (focus === 'ai') {
    summaryText = "Artificial Intelligence and Data Science graduate with hands-on experience designing cutting-edge Generative AI applications, bilingually-grounded conversational voice assistants, and multi-modal intelligent platforms. Specializes in LLM orchestration, embedding architectures, real-time speech interaction (Whisper, Edge-TTS), and Python FastAPI microservices with PyTorch.";
  } else if (focus === 'fullstack') {
    summaryText = "Software Developer and AI Engineer with deep hands-on expertise building production-ready responsive full-stack applications. Highly skilled in developing modern interactive React.js frontends with Tailwind CSS, paired with robust, high-performance Python FastAPI and Flask server backends, database schema designs using PostgreSQL/SQLite, and real-time WebSocket messaging pipelines.";
  } else if (focus === 'cv') {
    summaryText = "AI & Computer Vision Specialist with rich research-oriented and practical implementation experience in medical scanning processing and high-fidelity image restoration. Highly proficient in Python, PyTorch, and OpenCV, specializing in Real-ESRGAN super-resolution algorithms, image analytics (FFmpeg/OCR), and GPU-accelerated graphics engineering.";
  }

  // Focus-aware Skill Groups ordering and prioritization
  let orderedSkillGroups = [...SKILL_GROUPS];
  if (focus === 'ai') {
    // Bring AI / ML Core Tools to the top
    const aiGroupIdx = orderedSkillGroups.findIndex(g => g.category.includes('AI / ML'));
    if (aiGroupIdx > -1) {
      const [aiGroup] = orderedSkillGroups.splice(aiGroupIdx, 1);
      orderedSkillGroups.unshift(aiGroup);
    }
  } else if (focus === 'fullstack') {
    // Bring Frameworks & Libraries to the top
    const fwGroupIdx = orderedSkillGroups.findIndex(g => g.category.includes('Frameworks'));
    if (fwGroupIdx > -1) {
      const [fwGroup] = orderedSkillGroups.splice(fwGroupIdx, 1);
      orderedSkillGroups.unshift(fwGroup);
    }
  } else if (focus === 'cv') {
    // Prioritize Frameworks (PyTorch/OpenCV) and AI ML tools
    const fwGroupIdx = orderedSkillGroups.findIndex(g => g.category.includes('Frameworks'));
    if (fwGroupIdx > -1) {
      const [fwGroup] = orderedSkillGroups.splice(fwGroupIdx, 1);
      orderedSkillGroups.unshift(fwGroup);
    }
  }

  // Focus-aware Projects highlighting (reordering to highlight the most relevant)
  let orderedProjects = [...PROJECTS];
  if (focus === 'cv') {
    // Bring medical image enhancement project (id "03") to first index
    const mIdx = orderedProjects.findIndex(p => p.id === "03");
    if (mIdx > -1) {
      const [medProj] = orderedProjects.splice(mIdx, 1);
      orderedProjects.unshift(medProj);
    }
  } else if (focus === 'ai' || focus === 'default') {
    // Keep CartTalk and LMS assistant first
  }

  // HELPER METH: Draw lines matching selected theme
  const drawLine = () => {
    doc.setDrawColor(colors.accentLine[0], colors.accentLine[1], colors.accentLine[2]);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;
  };

  // 1. PAGE HEADER (NAME AND DESIGNATION TITLE)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(colors.primaryText[0], colors.primaryText[1], colors.primaryText[2]);
  doc.text(PERSONAL_INFO.name, pageWidth / 2, y, { align: 'center' });
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  
  let subtitleLine = `${PERSONAL_INFO.title}  |  ${PERSONAL_INFO.subTitle}`;
  if (focus === 'ai') {
    subtitleLine = "AI & LLM Solutions Specialist  |  Generative AI Engineer";
  } else if (focus === 'fullstack') {
    subtitleLine = "Full-Stack Software Engineer  |  Python & React Developer";
  } else if (focus === 'cv') {
    subtitleLine = "Computer Vision Deep Learning Specialist  |  AI & Data Science Engineer";
  }
  doc.text(subtitleLine, pageWidth / 2, y, { align: 'center' });
  y += 6.5;

  // Contact Info Row
  doc.setFont('helvetica', 'light');
  doc.setFontSize(8.5);
  doc.setTextColor(colors.mutedText[0], colors.mutedText[1], colors.mutedText[2]);
  const contactText = `${PERSONAL_INFO.phone}   |   ${PERSONAL_INFO.email}   |   linkedin.com/in/abdulfahime   |   github.com/Fahim426`;
  doc.text(contactText, pageWidth / 2, y, { align: 'center' });
  y += 8;

  // 2. PROFESSIONAL SUMMARY SECTION
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colors.subHeaders[0], colors.subHeaders[1], colors.subHeaders[2]);
  
  let summaryHeader = 'PROFESSIONAL SUMMARY';
  if (focus !== 'default') {
    summaryHeader = `PROFESSIONAL SUMMARY (${focus.toUpperCase()} FOCUS)`;
  }
  doc.text(summaryHeader, margin, y);
  y += 2;
  drawLine();

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);
  
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, margin, y);
  y += (summaryLines.length * 4) + 6;

  // 3. EDUCATION SECTION
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colors.subHeaders[0], colors.subHeaders[1], colors.subHeaders[2]);
  doc.text('EDUCATION', margin, y);
  y += 2;
  drawLine();

  EDUCATION_LIST.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(0, 0, 0);
    doc.text(edu.degree, margin, y);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(110, 110, 110);
    doc.text(edu.period, pageWidth - margin, y, { align: 'right' });
    y += 4.5;
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(colors.accentLine[0], colors.accentLine[1], colors.accentLine[2]);
    doc.text(`${edu.institution}, ${edu.location}`, margin, y);
    y += 7;
  });

  // 4. WORK EXPERIENCE SECTION
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colors.subHeaders[0], colors.subHeaders[1], colors.subHeaders[2]);
  doc.text('PROFESSIONAL EXPERIENCE', margin, y);
  y += 2;
  drawLine();

  EXPERIENCES.forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(0, 0, 0);
    doc.text(exp.role, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(110, 110, 110);
    doc.text(exp.period, pageWidth - margin, y, { align: 'right' });
    y += 4.5;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(colors.accentLine[0], colors.accentLine[1], colors.accentLine[2]);
    doc.text(exp.company, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(110, 110, 110);
    doc.text(exp.location, pageWidth - margin, y, { align: 'right' });
    y += 6;

    doc.setTextColor(40, 40, 40);
    exp.highlights.forEach((hl) => {
      if (y > pageHeight - margin - 8) {
        doc.addPage();
        y = 15;
      }
      doc.setFont('helvetica', 'bold');
      doc.text('•', margin + 2, y);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const hlLines = doc.splitTextToSize(hl, contentWidth - 6);
      doc.text(hlLines, margin + 5, y);
      y += (hlLines.length * 3.8) + 1.5;
    });
    y += 2;
  });

  // 5. SELECTED PROJECTS SECTION
  if (y > pageHeight - margin - 15) {
    doc.addPage();
    y = 15;
  }
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colors.subHeaders[0], colors.subHeaders[1], colors.subHeaders[2]);
  doc.text('SELECTED ENGINEERING PROJECTS', margin, y);
  y += 2;
  drawLine();

  orderedProjects.forEach((proj) => {
    if (y > pageHeight - margin - 12) {
      doc.addPage();
      y = 15;
    }
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(0, 0, 0);
    
    const titleString = `${proj.title} (${proj.year})`;
    doc.text(titleString, margin, y);
    y += 4;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(colors.accentLine[0], colors.accentLine[1], colors.accentLine[2]);
    doc.text(`Stack: ${proj.technologies.join(', ')}`, margin + 2, y);
    y += 4.5;

    doc.setTextColor(40, 40, 40);
    proj.description.forEach((desc) => {
      if (y > pageHeight - margin - 8) {
        doc.addPage();
        y = 15;
      }
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text('•', margin + 2, y);
      
      doc.setFont('helvetica', 'normal');
      const descLines = doc.splitTextToSize(desc, contentWidth - 6);
      doc.text(descLines, margin + 5, y);
      y += (descLines.length * 3.8) + 1.5;
    });
    y += 2;
  });

  // 6. TECHNICAL SKILLS SECTION
  if (y > pageHeight - margin - 25) {
    doc.addPage();
    y = 15;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colors.subHeaders[0], colors.subHeaders[1], colors.subHeaders[2]);
  doc.text('TECHNICAL SKILLS & TOOLSETS', margin, y);
  y += 2;
  drawLine();

  orderedSkillGroups.forEach((sg) => {
    if (y > pageHeight - margin - 8) {
      doc.addPage();
      y = 15;
    }
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(0, 0, 0);
    doc.text(`${sg.category}:`, margin, y);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(40, 40, 40);
    const itemsText = sg.items.join(', ');
    const itemsLines = doc.splitTextToSize(itemsText, contentWidth - 45);
    doc.text(itemsLines, margin + 45, y);
    y += Math.max(4.5, (itemsLines.length * 3.8) + 1.5);
  });
  y += 3;

  // 7. CERTIFICATIONS & ACCREDITATIONS SECTION
  if (y > pageHeight - margin - 15) {
    doc.addPage();
    y = 15;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colors.subHeaders[0], colors.subHeaders[1], colors.subHeaders[2]);
  doc.text('CERTIFICATIONS & ACCREDITATIONS', margin, y);
  y += 2;
  drawLine();

  CERTIFICATIONS.forEach((cert) => {
    if (y > pageHeight - margin - 8) {
      doc.addPage();
      y = 15;
    }
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(0, 0, 0);
    doc.text(`${cert.name} — ${cert.issuer}`, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 100, 100);
    doc.text(cert.date, pageWidth - margin, y, { align: 'right' });
    y += 5.5;
  });

  // Save the custom tailored PDF
  const filename = `Y_S_Abdul_Fahime_${focus !== 'default' ? focus.toUpperCase() + '_' : ''}Resume.pdf`;
  doc.save(filename);
}
