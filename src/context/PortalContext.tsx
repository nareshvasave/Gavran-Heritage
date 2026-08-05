'use client';

import React, { createContext, useContext, useState } from 'react';
import { Recipe } from '@/data/communityData';

interface PortalContextType {
  isCustomerDashboardOpen: boolean;
  isAiRecommendationOpen: boolean;
  isPartnerRegistrationOpen: boolean;
  isRecipeModalOpen: boolean;
  selectedRecipe: Recipe | null;
  setIsCustomerDashboardOpen: (open: boolean) => void;
  setIsAiRecommendationOpen: (open: boolean) => void;
  setIsPartnerRegistrationOpen: (open: boolean) => void;
  setIsRecipeModalOpen: (open: boolean) => void;
  setSelectedRecipe: (recipe: Recipe | null) => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCustomerDashboardOpen, setIsCustomerDashboardOpen] = useState(false);
  const [isAiRecommendationOpen, setIsAiRecommendationOpen] = useState(false);
  const [isPartnerRegistrationOpen, setIsPartnerRegistrationOpen] = useState(false);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <PortalContext.Provider
      value={{
        isCustomerDashboardOpen,
        isAiRecommendationOpen,
        isPartnerRegistrationOpen,
        isRecipeModalOpen,
        selectedRecipe,
        setIsCustomerDashboardOpen,
        setIsAiRecommendationOpen,
        setIsPartnerRegistrationOpen,
        setIsRecipeModalOpen,
        setSelectedRecipe,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export const usePortal = () => {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
};
