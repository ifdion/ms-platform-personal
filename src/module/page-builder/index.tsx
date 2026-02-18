import { PageSectionsDynamicZone } from "../codegen/ms-cms-gql";
import { HeroSection } from "./components/HeroSection";
import { BlockSection } from "./components/BlockSection";
import { CardsSection } from "./components/CardsSection";
import { FaqSection } from "./components/FaqSection";
import { EnquiryFormSection } from "./components/EnquiryFormSection";
import { RegisterFormSection } from "./components/RegisterFormSection";
import { AgentArchiveSection } from "./components/AgentArchiveSection";
import { AgentArchiveFilterSection } from "./components/AgentArchiveFilterSection";
import { AgentProfileSection } from "./components/AgentProfileSection";
import { AgentRegistrationSection } from "./components/AgentRegistrationSection";
import { ModalSection } from "./components/ModalSection";
import { ModalEnquirySection } from "./components/ModalEnquirySection";
import { MortgageCalculatorSection } from "./components/MortgageCalculatorSection";
import { PropertyArchiveSection } from "./components/PropertyArchiveSection";
import { PropertyArchiveFilterSection } from "./components/PropertyArchiveFilterSection";
import { PropertyArchiveInternalLinksSection } from "./components/PropertyArchiveInternalLinksSection";
import { PropertyDetailSection } from "./components/PropertyDetailSection";
import { PropertyGallerySection } from "./components/PropertyGallerySection";
import { SubUnitsSection } from "./components/SubUnitsSection";
import { HtmlContentSection } from "./components/HtmlContentSection";

interface PageBuilderProps {
  sections: PageSectionsDynamicZone[];
}

export function PageBuilder({ sections }: PageBuilderProps) {
  return (
    <div>
      {sections.map((section, index) => {
        if (!("__typename" in section) || !section.__typename) return null;

        const key = `${section.__typename}-${"id" in section ? section.id : index}`;

        switch (section.__typename) {
          case "ComponentSectionsHero":
            return <HeroSection key={key} {...section} />;
          case "ComponentSectionsBlock":
            return <BlockSection key={key} {...section} />;
          case "ComponentSectionsCards":
            return <CardsSection key={key} {...section} />;
          case "ComponentSectionsFaq":
            return <FaqSection key={key} {...section} />;
          case "ComponentSectionsEnquiryForm":
            return <EnquiryFormSection key={key} {...section} />;
          case "ComponentSectionsRegisterForm":
            return <RegisterFormSection key={key} {...section} />;
          case "ComponentSectionsAgentArchive":
            return <AgentArchiveSection key={key} {...section} />;
          case "ComponentSectionsAgentArchiveFilter":
            return <AgentArchiveFilterSection key={key} {...section} />;
          case "ComponentSectionsAgentProfile":
            return <AgentProfileSection key={key} {...section} />;
          case "ComponentSectionsAgentRegistration":
            return <AgentRegistrationSection key={key} {...section} />;
          case "ComponentSectionsModal":
            return <ModalSection key={key} {...section} />;
          case "ComponentSectionsModalEnquiry":
            return <ModalEnquirySection key={key} {...section} />;
          case "ComponentSectionsMortgageCalculator":
            return <MortgageCalculatorSection key={key} {...section} />;
          case "ComponentSectionsPropertyArchive":
            return <PropertyArchiveSection key={key} {...section} />;
          case "ComponentSectionsPropertyArchiveFilter":
            return <PropertyArchiveFilterSection key={key} {...section} />;
          case "ComponentSectionsPropertyArchiveInternalLinks":
            return (
              <PropertyArchiveInternalLinksSection key={key} {...section} />
            );
          case "ComponentSectionsPropertyDetail":
            return <PropertyDetailSection key={key} {...section} />;
          case "ComponentSectionsPropertyGallery":
            return <PropertyGallerySection key={key} {...section} />;
          case "ComponentSectionsSubUnits":
            return <SubUnitsSection key={key} {...section} />;
          case "ComponentSectionsHtmlContent":
            return <HtmlContentSection key={key} {...section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
