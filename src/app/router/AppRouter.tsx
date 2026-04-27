import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../layout/AppShell'
import { AdditionalProductsPage } from '../../features/quote/pages/AdditionalProductsPage'
import { AdditionalProductsDecisionPage } from '../../features/quote/pages/AdditionalProductsDecisionPage'
import { BeneficiariesPage } from '../../features/quote/pages/BeneficiariesPage'
import { CompareDecisionPage } from '../../features/quote/pages/CompareDecisionPage'
import { CompareDownloadPage } from '../../features/quote/pages/CompareDownloadPage'
import { ComparePlansPage } from '../../features/quote/pages/ComparePlansPage'
import { DependentsPage } from '../../features/quote/pages/DependentsPage'
import { EndPage } from '../../features/quote/pages/EndPage'
import { FinalActionPage } from '../../features/quote/pages/FinalActionPage'
import { HolderDataPage } from '../../features/quote/pages/HolderDataPage'
import { PlanSelectionPage } from '../../features/quote/pages/PlanSelectionPage'
import { PlansPage } from '../../features/quote/pages/PlansPage'
import { ProductSelectionPage } from '../../features/quote/pages/ProductSelectionPage'
import { ProductsPage } from '../../features/quote/pages/ProductsPage'
import { PromotionsPage } from '../../features/quote/pages/PromotionsPage'
import { QuoteDownloadPage } from '../../features/quote/pages/QuoteDownloadPage'
import { SaleLoginPage } from '../../features/quote/pages/SaleLoginPage'
import { SaleStagePage } from '../../features/quote/pages/SaleStagePage'
import { SendQuoteFollowUpPage } from '../../features/quote/pages/SendQuoteFollowUpPage'
import { SendQuoteLoginPage } from '../../features/quote/pages/SendQuoteLoginPage'
import { StartQuotePage } from '../../features/quote/pages/StartQuotePage'
import { StartSalePage } from '../../features/quote/pages/StartSalePage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/quote/start" replace />} />
        <Route element={<AppShell />}>
          <Route path="/quote/start" element={<StartQuotePage />} />
          <Route path="/quote/holder" element={<HolderDataPage />} />
          <Route path="/quote/dependents" element={<DependentsPage />} />
          <Route path="/quote/beneficiaries" element={<BeneficiariesPage />} />
          <Route path="/quote/products" element={<ProductsPage />} />
          <Route
            path="/quote/product-selection"
            element={<ProductSelectionPage />}
          />
          <Route path="/quote/plans" element={<PlansPage />} />
          <Route path="/quote/plan-selection" element={<PlanSelectionPage />} />
          <Route path="/quote/compare-decision" element={<CompareDecisionPage />} />
          <Route path="/quote/compare" element={<ComparePlansPage />} />
          <Route
            path="/quote/compare-download"
            element={<CompareDownloadPage />}
          />
          <Route
            path="/quote/additional-products-decision"
            element={<AdditionalProductsDecisionPage />}
          />
          <Route
            path="/quote/additional-products"
            element={<AdditionalProductsPage />}
          />
          <Route path="/quote/promotions" element={<PromotionsPage />} />
          <Route path="/quote/final-action" element={<FinalActionPage />} />
          <Route path="/quote/download" element={<QuoteDownloadPage />} />
          <Route path="/quote/send-login" element={<SendQuoteLoginPage />} />
          <Route
            path="/quote/send-follow-up"
            element={<SendQuoteFollowUpPage />}
          />
          <Route path="/quote/start-sale" element={<StartSalePage />} />
          <Route path="/quote/sale-login" element={<SaleLoginPage />} />
          <Route path="/quote/sale-stage" element={<SaleStagePage />} />
          <Route path="/quote/end" element={<EndPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/quote/start" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
