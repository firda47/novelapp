"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle } from "../../atoms/Card";
import { ThemeToggleButton } from "../../common/ThemeToggleButton";
import PageBreadcrumb from "../../common/PageBreadCrumb";

interface TermsSection {
  title: string;
  content: string | string[];
}

interface TermsContent {
  header: string;
  intro: string;
  sections: TermsSection[];
  contact: string;
}

const termsContent: TermsContent = {
  header: "Terms and Conditions for Novel Writers",
  intro:
    'This document outlines the Terms and Conditions ("Terms") for novel writers using our platform NovelAuthor. By signing up, submitting, or publishing any written content on the Platform, you ("the Author") agree to comply with all the conditions stated below. These Terms are established to maintain high standards of professionalism, creativity, and community safety.',
  sections: [
    {
      title: "1. Eligibility and Registration",
      content: [
        "Authors must be at least 18 years of age or have obtained parental or legal guardian consent to use the Platform.",
        "Each Author must register using valid and verifiable personal information. Impersonation or fraudulent identities are strictly prohibited.",
      ],
    },
    {
      title: "2. Content Requirements",
      content: [
        "To be eligible for publication and monetization, each novel must:",
        "- Contain a minimum of 60,000 words in total.",
        "- Consist of at least 10 completed chapters.",
        "- Be written in clear, grammatically correct language in accordance with standard writing norms.",
        "Authors are encouraged to maintain consistency in storytelling, character development, and thematic relevance throughout their work.",
      ],
    },
    {
      title: "3. Publication and Moderation Policy",
      content: [
        "All submitted content is subject to editorial review prior to publication.",
        "We reserve the right to accept, reject, remove, or request revisions on any content based on:",
        "- Quality of writing",
        "- Adherence to platform standards",
        "- Originality and creativity",
        "- Compliance with legal and ethical guidelines",
        "The Platform maintains full discretion in determining whether a novel is suitable for publication or monetization.",
      ],
    },
    {
      title: "4. Prohibited Content",
      content: [
        "Authors are strictly prohibited from including the following in their submissions:",
        "- Profanity, vulgarity, or hate speech in any form",
        "- Sexually explicit or pornographic content, unless it is appropriately labeled, age-gated, and complies with our content rating guidelines",
        "- Violence, abuse, or harassment, including content that glorifies self-harm, suicide, or illegal activity",
        "- Discrimination based on race, gender, sexuality, religion, nationality, or disability",
        "- Plagiarized content or content that violates copyright, trademarks, or other intellectual property rights",
        "- False or misleading information, including conspiracy theories or harmful misinformation",
        "Violations may result in content removal, account suspension, or permanent bans.",
      ],
    },
    {
      title: "5. Content Ownership and Licensing",
      content: [
        "Authors retain full ownership of their original content.",
        "By publishing a novel on the Platform, the Author grants the Platform a non-exclusive, royalty-free, worldwide license to:",
        "- Host and display the content",
        "- Promote the content on affiliated channels",
        "- Monetize the content through advertising, subscriptions, or partner programs",
        "This license is revocable upon the Author’s written request, subject to the termination of ongoing monetization agreements.",
      ],
    },
    {
      title: "6. Monetization and Revenue Sharing",
      content: [
        "Only published novels that meet platform standards are eligible for monetization.",
        "The Platform may offer monetization options, including but not limited to:",
        "- Ad revenue sharing",
        "- Premium reader subscriptions",
        "- Reward-based programs",
        "- Sales-based income from chapters or full-book purchases",
        "Specific monetization terms will be outlined in separate agreements between the Author and the Platform.",
        "The Platform reserves the right to modify monetization models and revenue sharing percentages with prior notice.",
      ],
    },
    {
      title: "7. Author Conduct and Community Behavior",
      content: [
        "Authors are expected to conduct themselves professionally in all interactions within the platform, including comments, forums, and private messages.",
        "Harassment, bullying, spamming, or other disruptive behavior may result in disciplinary actions.",
        "The Platform reserves the right to take appropriate action in response to any violations, including removal of privileges or legal action if necessary.",
      ],
    },
    {
      title: "8. Content Updates and Maintenance",
      content: [
        "Authors are responsible for updating their work and ensuring continuity and quality throughout their novel.",
        "Incomplete or abandoned works may be flagged and removed from public listings.",
      ],
    },
    {
      title: "9. Termination and Account Suspension",
      content: [
        "The Platform reserves the right to suspend or terminate accounts that:",
        "- Repeatedly violate content or behavior guidelines",
        "- Are involved in fraudulent activities or impersonation",
        "- Breach monetization terms or legal agreements",
        "Authors may terminate their account and request content removal at any time, subject to active monetization or publication contracts.",
      ],
    },
    {
      title: "10. Platform Rights and Legal Disclaimer",
      content: [
        "The Platform does not guarantee visibility, readership, or income from any submitted work.",
        "While we strive to provide a reliable and secure service, we are not liable for:",
        "- Technical errors or downtime",
        "- Loss of data due to user error or third-party actions",
        "- Unauthorized use of content by external parties",
      ],
    },
    {
      title: "11. Amendments and Updates",
      content: [
        "These Terms may be updated periodically. Authors will be notified of significant changes via email or internal platform notices.",
        "Continued use of the Platform after updates constitutes acceptance of the revised Terms.",
      ],
    },
    {
      title: "12. Contact and Support",
      content: [
        "If you have any questions regarding these Terms or your content, please contact our support team at support@novelauthor.com.",
      ],
    },
  ],
  contact:
    "For any questions, please contact our support team at support@novelauthor.com.",
};

const TermsConditionPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className=" flex flex-items-center justify-between">
          <div className="flex justify-between items-center mb-6">
            {/* <HeaderWithBackButton pageTitle={"Terms of Condition"} /> */}
            <PageBreadcrumb pageTitle={"Terms of Condition"} />
          </div>
          <ThemeToggleButton />
        </div>

        <Card className="border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
          <CardHeader className="text-lg font-semibold text-gray-900 dark:text-white">
            <CardTitle>{termsContent.header}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              {termsContent.intro}
            </p>

            {termsContent.sections.map((section, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {section.title}
                </h3>
                {Array.isArray(section.content) ? (
                  <ul className="list-disc pl-5 space-y-1">
                    {section.content.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-gray-600 dark:text-gray-300 text-sm sm:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                    {section.content}
                  </p>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                {termsContent.contact}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TermsConditionPage;
