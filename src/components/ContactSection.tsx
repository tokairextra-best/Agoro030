/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Phone, Calendar, ArrowRight, CheckCircle2, ShieldCheck, AlertTriangle, RefreshCw, FileText } from 'lucide-react';
import { LiftAuditInput, LiftAuditResult, InspectionRequest } from '../types';

interface ContactSectionProps {
  initialServiceCategory?: string;
  initialServiceTitle?: string;
}

export default function ContactSection({ initialServiceCategory, initialServiceTitle }: ContactSectionProps) {
  // --- Risk Calculator / Diagnostics Tool State ---
  const [auditInput, setAuditInput] = useState<LiftAuditInput>({
    liftAge: 8,
    brand: 'Otis',
    usageLevel: 'high',
    repairFrequency: 'monthly',
    lastInspectionMonths: 6
  });

  const [auditResult, setAuditResult] = useState<LiftAuditResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // --- Contact Form State ---
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    buildingType: 'Commercial Office Tower',
    location: 'Lagos',
    issueDescription: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<InspectionRequest | null>(null);

  // Common Lift Brands in Nigeria
  const BRANDS = ['Otis', 'Schindler', 'Kone', 'ThyssenKrupp', 'Sigma', 'Hyundai', 'Orona', 'Mitsubishi', 'Other / Unknown'];

  // Calculate Risk Score & Diagnostic Assessment
  const runDiagnostics = (e: FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);

    setTimeout(() => {
      let score = 10; // base score

      // Lift Age factor
      if (auditInput.liftAge > 20) score += 35;
      else if (auditInput.liftAge > 12) score += 25;
      else if (auditInput.liftAge > 5) score += 15;

      // Usage level
      if (auditInput.usageLevel === 'high') score += 20;
      else if (auditInput.usageLevel === 'medium') score += 10;

      // Repair frequency
      if (auditInput.repairFrequency === 'weekly') score += 30;
      else if (auditInput.repairFrequency === 'monthly') score += 15;

      // Last inspection
      if (auditInput.lastInspectionMonths > 12) score += 15;
      else if (auditInput.lastInspectionMonths > 6) score += 5;

      // Bound score
      score = Math.min(Math.max(score, 5), 100);

      // Determine Category
      let category: 'Low' | 'Moderate' | 'High' | 'Critical' = 'Low';
      let interval = '12 Months (Standard)';
      let plan = '';
      let steps: string[] = [];

      if (score >= 80) {
        category = 'Critical';
        interval = 'Immediate Shutdown & Structural Inspection Required';
        plan = 'Your lift system displays signs of severe operational deterioration and controller instability. Continued running without technical safety audits carries serious failure risk.';
        steps = [
          'Perform deep ultrasonic rope/cable friction audit immediately.',
          'Assess microprocessors for obsolete card logic errors.',
          'Replace mechanical contactors and run load safety gear test.'
        ];
      } else if (score >= 50) {
        category = 'High';
        interval = 'Bi-Weekly Preventive Maintenance Audit Recommended';
        plan = 'The combination of high building traffic and frequent minor repairs indicates standard preventive routines are failing to address underlying friction issues.';
        steps = [
          'Upgrade routine maintenance frequency to bi-weekly.',
          'Run VVVF inverter current-draw diagnostics.',
          'Verify cab door operator and mechanical lock tolerance.'
        ];
      } else if (score >= 25) {
        category = 'Moderate';
        interval = 'Monthly Preventive Assessment';
        plan = 'System is within safe limits but shows standard wear. Implementing a structured lube and inspection cycle will extend lift lifespan by 10-15 years.';
        steps = [
          'Verify traction machine brake clearance.',
          'Perform dynamic lube tuning on guidance rails.',
          'Test Automatic Emergency Rescue Battery operation.'
        ];
      } else {
        category = 'Low';
        interval = 'Quarterly Routine Maintenance';
        plan = 'System is in excellent engineering condition. Continue standard scheduled inspections to preserve structural lifespan.';
        steps = [
          'Maintain quarterly certification logs.',
          'Confirm minor sensor clearances during routine sweeps.'
        ];
      }

      setAuditResult({
        riskScore: score,
        riskCategory: category,
        recommendedInterval: interval,
        nextSteps: steps,
        actionPlan: plan
      });

      // Populate Issue Description with audit results to help the user submit
      setFormData((prev) => ({
        ...prev,
        issueDescription: `[SYSTEM DIAGNOSTICS ASSESSMENT REPORT GENERATED]
- Brand: ${auditInput.brand} (Age: ${auditInput.liftAge} Years)
- Usage Intensity: ${auditInput.usageLevel.toUpperCase()}
- Breakdown Risk Score: ${score}/100 (${category.toUpperCase()} RISK)
- Recommended Protocol: ${interval}

Symptoms/Description:
We would like to book a professional physical inspection to verify these results.`
      }));

      setIsCalculating(false);
    }, 850);
  };

  // Submit Contact Form
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill out your Name and Phone Number.');
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = `AG-${Math.floor(Math.random() * 90000) + 10000}`;
      const request: InspectionRequest = {
        id: generatedId,
        name: formData.name,
        company: formData.company || 'Private Owner',
        email: formData.email || 'info@corporate.ng',
        phone: formData.phone,
        buildingType: formData.buildingType,
        location: formData.location,
        issueDescription: formData.issueDescription || 'Standard Lift Inspection and Safety Assessment requested.',
        requestedDate: new Date().toLocaleDateString('en-NG', { dateStyle: 'long' }),
        status: 'scheduled'
      };

      setSubmittedRequest(request);
      setIsSubmitting(false);
    }, 1100);
  };

  // Clear Submitted State to allow new form
  const resetForm = () => {
    setSubmittedRequest(null);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      buildingType: 'Commercial Office Tower',
      location: 'Lagos',
      issueDescription: ''
    });
  };

  return (
    <section id="contact" className="py-20 bg-[#FEFAE0] scroll-mt-16 border-b-2 border-[#2D3319]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid Container split into Diagnostic Calculator and Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Diagnostics Tool (lg:col-span-5) */}
          <div id="audit-tool" className="lg:col-span-5 space-y-8 scroll-mt-24">
            <div className="space-y-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
                Interactive B2B Suite
              </span>
              <h2 className="font-sans font-black text-2xl sm:text-3xl text-[#2D3319] tracking-tight uppercase leading-none">
                LIFT HEALTH & RELIABILITY DIAGNOSTICS
              </h2>
              <div className="w-12 h-1 bg-[#D4A373]" />
              <p className="font-sans text-[#2D3319]/85 text-sm leading-relaxed">
                Facility managers can instantly compute their elevator risk score. Use this mathematical diagnostic audit tool to generate safety action plans and auto-populate your booking request.
              </p>
            </div>

            {/* Diagnostic Input Form */}
            <form onSubmit={runDiagnostics} className="bg-[#FEFAE0] border-2 border-[#2D3319] p-6 rounded-none space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                    Equipment Age (Yrs)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={auditInput.liftAge}
                    onChange={(e) => setAuditInput({ ...auditInput, liftAge: parseInt(e.target.value) || 1 })}
                    className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-mono text-[#2D3319] text-sm focus:outline-none focus:border-[#D4A373]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                    Original Brand
                  </label>
                  <select
                    value={auditInput.brand}
                    onChange={(e) => setAuditInput({ ...auditInput, brand: e.target.value })}
                    className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-xs sm:text-sm focus:outline-none focus:border-[#D4A373]"
                  >
                    {BRANDS.map((br) => (
                      <option key={br} value={br}>{br}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                  Daily Usage Intensity
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setAuditInput({ ...auditInput, usageLevel: level })}
                      className={`py-2 rounded-none font-sans text-xs font-bold border-2 transition-colors cursor-pointer ${
                        auditInput.usageLevel === level
                          ? 'bg-[#2D3319] text-[#FEFAE0] border-[#2D3319]'
                          : 'bg-[#FAEDCD] text-[#2D3319] border-[#2D3319]/60 hover:bg-[#FEFAE0]'
                      }`}
                    >
                      {level === 'low' && 'Low (Res)'}
                      {level === 'medium' && 'Medium (Hotel)'}
                      {level === 'high' && 'High (Tower)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                    Repair Frequency
                  </label>
                  <select
                    value={auditInput.repairFrequency}
                    onChange={(e) => setAuditInput({ ...auditInput, repairFrequency: e.target.value as any })}
                    className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-xs sm:text-sm focus:outline-none focus:border-[#D4A373]"
                  >
                    <option value="rarely">Rarely (Annual)</option>
                    <option value="monthly">Monthly minor bugs</option>
                    <option value="weekly">Weekly breakdowns</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                    Months Since Last Audit
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="60"
                    value={auditInput.lastInspectionMonths}
                    onChange={(e) => setAuditInput({ ...auditInput, lastInspectionMonths: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-mono text-[#2D3319] text-sm focus:outline-none focus:border-[#D4A373]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isCalculating}
                className="w-full bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] py-3 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center space-x-2 border border-[#2D3319] cursor-pointer"
              >
                {isCalculating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing Engineering Variables...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                    <span>Run Diagnostic Algorithm</span>
                  </>
                )}
              </button>
            </form>

            {/* Diagnostic Results Render */}
            {auditResult && (
              <div className="bg-[#2D3319] text-[#FEFAE0] p-6 rounded-none border-2 border-[#2D3319] space-y-4 animate-fade-in shadow-md">
                <div className="flex items-center justify-between border-b border-[#FEFAE0]/10 pb-3">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-[#D4A373]" />
                    <span className="font-mono text-xs text-[#FAEDCD] uppercase tracking-wider font-bold">SYSTEM REPORT SUMMARY</span>
                  </div>
                  <span className={`text-[10px] font-mono font-black px-2.5 py-1 rounded-none ${
                    auditResult.riskCategory === 'Critical' ? 'bg-red-950 text-red-400 border border-red-800' :
                    auditResult.riskCategory === 'High' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                    auditResult.riskCategory === 'Moderate' ? 'bg-[#D4A373]/10 text-[#D4A373] border border-[#D4A373]/30' :
                    'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {auditResult.riskCategory.toUpperCase()} RISK
                  </span>
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="font-mono text-4xl font-extrabold text-[#D4A373]">{auditResult.riskScore}</span>
                  <span className="font-sans text-xs text-[#FEFAE0]/70">/ 100 Breakdown Probability Score</span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#FEFAE0]/95 leading-relaxed bg-[#2D3319]/50 p-3 rounded-none border border-[#FEFAE0]/10">
                  <strong>Assessment:</strong> {auditResult.actionPlan}
                </p>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#FEFAE0]/70 font-bold block">
                    Recommended Technical Steps:
                  </span>
                  <ul className="space-y-1.5 text-xs">
                    {auditResult.nextSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-[#FEFAE0]/90">
                        <span className="text-[#D4A373] font-bold mt-0.5">•</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 text-center border-t border-[#FEFAE0]/10">
                  <p className="text-[10px] font-mono text-[#CCD5AE]">
                    Recommended Protocol: {auditResult.recommendedInterval}
                  </p>
                  <p className="text-[9px] font-sans text-[#FEFAE0]/50 mt-2">
                    *Report data has been formatted and copied to the main contact booking form below.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Modern Contact Form (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FEFAE0] bg-[#D4A373] px-3 py-1.5 rounded-none border border-[#2D3319]/20">
                Conversion Hub
              </span>
              <h2 className="font-sans font-black text-2xl sm:text-3xl text-[#2D3319] tracking-tight uppercase leading-none">
                SCHEDULE A SAFETY LIFT INSPECTION
              </h2>
              <div className="w-12 h-1 bg-[#D4A373]" />
              <p className="font-sans text-[#2D3319]/85 text-sm leading-relaxed">
                Book a senior lift engineer to perform physical vibration audits, controller testing, and tension safety diagnostics on your building.
              </p>
            </div>

            {/* Main Form State Render */}
            {submittedRequest ? (
              <div className="bg-[#FAEDCD] border-2 border-[#2D3319] p-6 sm:p-10 rounded-none text-[#2D3319] space-y-6">
                <div className="flex items-center space-x-3 text-[#2D3319]">
                  <CheckCircle2 className="w-8 h-8 text-emerald-800 shrink-0 animate-bounce" />
                  <div>
                    <h3 className="font-sans font-black text-lg sm:text-xl leading-tight uppercase">
                      Service Request Registered
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#2D3319]/80 font-bold italic">
                      An Agoro Lead Engineer has been assigned to your case.
                    </p>
                  </div>
                </div>

                {/* Simulated PDF Receipt */}
                <div className="bg-[#FEFAE0] border-2 border-[#2D3319] p-6 rounded-none font-mono text-xs text-[#2D3319] space-y-4">
                  <div className="flex justify-between border-b border-[#2D3319]/10 pb-2 text-[10px] font-bold text-[#2D3319]/60">
                    <span>AGORO CONTRACT SYSTEM</span>
                    <span className="text-emerald-800 font-extrabold">STATUS: SCHEDULED</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <div>
                      <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black">DISPATCH ID</span>
                      <span className="font-bold text-[#2D3319]">{submittedRequest.id}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black">CLIENT ASSIGNED</span>
                      <span className="font-bold text-[#2D3319]">{submittedRequest.name}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black">CORPORATE BODY</span>
                      <span className="font-bold text-[#2D3319]">{submittedRequest.company}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black">PHONE SLA</span>
                      <span className="font-bold text-[#2D3319]">{submittedRequest.phone}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black">BUILDING ENVIRONMENT</span>
                      <span className="font-bold text-[#2D3319]">{submittedRequest.buildingType}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black">ZONE</span>
                      <span className="font-bold text-[#2D3319]">{submittedRequest.location}</span>
                    </div>
                  </div>

                  <div className="border-t border-[#2D3319]/10 pt-3">
                    <span className="text-[9px] text-[#2D3319]/60 block uppercase font-black mb-1">TECHNICAL SCOPE</span>
                    <p className="text-[11px] text-[#2D3319]/90 bg-[#FEFAE0] p-2.5 rounded-none border border-[#2D3319]/10 whitespace-pre-wrap font-sans italic">
                      {submittedRequest.issueDescription}
                    </p>
                  </div>

                  <div className="border-t border-[#2D3319]/10 pt-2 text-center text-[10px] text-[#D4A373] font-bold uppercase tracking-widest">
                    Target Mobilization Window: Under 24 Hours
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
                  <button
                    onClick={resetForm}
                    className="flex-grow bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] py-3.5 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer border border-[#2D3319]"
                  >
                    Submit Another Request
                  </button>
                  <a
                    href="https://wa.me/2348000000000?text=Hi%20Agoro%20Lift%20Systems%2C%20I%20have%20registered%20inspection%20request%20ID%20"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-grow bg-[#FAEDCD] hover:bg-[#FEFAE0] text-[#2D3319] py-3.5 rounded-none font-sans text-xs uppercase tracking-widest font-bold transition-colors text-center border border-[#2D3319] block"
                  >
                    WhatsApp Verification
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="bg-[#FEFAE0] border-2 border-[#2D3319] p-6 sm:p-8 rounded-none space-y-4">
                {/* Visual indicator of preset category from Services/Hero */}
                {initialServiceTitle && (
                  <div className="bg-[#FAEDCD] border border-[#2D3319]/30 p-3 rounded-none font-sans text-xs sm:text-sm text-[#2D3319] font-bold flex items-center justify-between">
                    <span>Selected Service Corridor: {initialServiceTitle}</span>
                    <button
                      type="button"
                      onClick={() => {}}
                      className="text-[#D4A373] hover:underline uppercase text-[10px] tracking-widest font-mono"
                    >
                      Locked
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kolawole Alabi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-sm focus:outline-none focus:border-[#D4A373]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Marina Towers Facility Management"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-sm focus:outline-none focus:border-[#D4A373]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. k.alabi@marinatowers.ng"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-sm focus:outline-none focus:border-[#D4A373]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                      Phone Number (WhatsApp Preferred) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +234 803 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-sm focus:outline-none focus:border-[#D4A373]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                      Building Environment Type
                    </label>
                    <select
                      value={formData.buildingType}
                      onChange={(e) => setFormData({ ...formData, buildingType: e.target.value })}
                      className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-xs sm:text-sm focus:outline-none focus:border-[#D4A373]"
                    >
                      <option value="Commercial Office Tower">Commercial Office Tower</option>
                      <option value="Multi-Specialty Hospital">Multi-Specialty Hospital</option>
                      <option value="Residential Block of Apartments">Residential Block / Estate</option>
                      <option value="Premium Hotel / Resort">Premium Hotel / Resort</option>
                      <option value="Government Ministry / Agency">Government Ministry / Agency</option>
                      <option value="Luxury Private Residence">Luxury Private Residence</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                      Location / Region (Nigeria)
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-xs sm:text-sm focus:outline-none focus:border-[#D4A373]"
                    >
                      <option value="Lagos">Lagos (VI, Ikoyi, Ikeja, Lekki, Marina)</option>
                      <option value="Abuja">Abuja (Wuse, Maitama, Garki, Asokoro)</option>
                      <option value="Port Harcourt">Port Harcourt (GRA, Trans-Amadi)</option>
                      <option value="Kano">Kano</option>
                      <option value="Other Zone">Other Nigerian City</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#2D3319]/70 font-bold mb-1">
                    System Symptoms & Issue Description
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe any frequent lift stumbles, door sensor faults, leveling mismatch, high cabins vibrations, noise patterns, or select 'Run Diagnostics' on the left to pre-populate this with safe, calculated estimates."
                    value={formData.issueDescription}
                    onChange={(e) => setFormData({ ...formData, issueDescription: e.target.value })}
                    className="w-full bg-[#FEFAE0] border-2 border-[#2D3319] p-2.5 rounded-none font-sans text-[#2D3319] text-xs sm:text-sm focus:outline-none focus:border-[#D4A373] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#2D3319] hover:bg-[#D4A373] text-[#FEFAE0] py-3.5 rounded-none font-sans text-xs uppercase tracking-widest font-extrabold transition-colors border border-[#2D3319] cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Transmitting Service Protocol...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Submit Official Request & Book Inspection</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Quick direct contact channels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#FEFAE0] border-2 border-[#2D3319] p-4 rounded-none flex items-center space-x-3 text-[#2D3319]">
                <div className="bg-[#FAEDCD] p-2.5 rounded-none border border-[#2D3319]/10 text-[#2D3319]">
                  <Phone className="w-4 h-4 text-[#D4A373]" />
                </div>
                <div>
                  <span className="text-[9px] text-[#2D3319]/60 block font-mono font-bold uppercase leading-none">Direct Phone Line</span>
                  <span className="font-bold text-[#2D3319]">+234 (0) 800-AGORO-LIFTS</span>
                </div>
              </div>
              <div className="bg-[#FEFAE0] border-2 border-[#2D3319] p-4 rounded-none flex items-center space-x-3 text-[#2D3319]">
                <div className="bg-[#FAEDCD] p-2.5 rounded-none border border-[#2D3319]/10 text-[#2D3319]">
                  <Mail className="w-4 h-4 text-[#D4A373]" />
                </div>
                <div>
                  <span className="text-[9px] text-[#2D3319]/60 block font-mono font-bold uppercase leading-none">Engineering Desk</span>
                  <span className="font-bold text-[#2D3319]">desk@agorolifts.ng</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
