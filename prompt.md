Rebuild the Adapty website (https://adapty.io/) in my React project from these 18 captured sections, top to bottom. Match the captured look exactly: layout, spacing, fonts, colors, images, responsiveness and motion. Only adapt them to my brand if I ask.

Each section's ZIP is its complete source. For every section:

1. Download the ZIP of each section and copy its whole src/section/ folder into my project as src/sections/<folder>/. Copy every file in it (.jsx, .js, .css, .json, .svg, .html, images). Skip the rest of the ZIP: it is the Vite scaffold the capture was built in.
2. Render the sections in this order, each inside a wrapper with its own class:
```jsx
import RevenueosForSubscription from "./sections/revenueos-for-subscription/App.jsx"
import "./sections/revenueos-for-subscription/style.css"
import TrustedByAppPublishers from "./sections/trusted-by-app-publishers/App.jsx"
import "./sections/trusted-by-app-publishers/style.css"
import BuiltForEveryTeam from "./sections/built-for-every-team/App.jsx"
import "./sections/built-for-every-team/style.css"
import TheSdkAndBackendThat from "./sections/the-sdk-and-backend-that/App.jsx"
import "./sections/the-sdk-and-backend-that/style.css"
import AdaptyAtScale from "./sections/adapty-at-scale/App.jsx"
import "./sections/adapty-at-scale/style.css"
import BuildAndTestYourPurchase from "./sections/build-and-test-your-purchase/App.jsx"
import "./sections/build-and-test-your-purchase/style.css"
import PricingCallToAction from "./sections/pricing-call-to-action/App.jsx"
import "./sections/pricing-call-to-action/style.css"
import SeeRevenueInRealTime from "./sections/see-revenue-in-real-time/App.jsx"
import "./sections/see-revenue-in-real-time/style.css"
import GlamAiTestimonial from "./sections/glam-ai-testimonial/App.jsx"
import "./sections/glam-ai-testimonial/style.css"
import UserAcquisition from "./sections/user-acquisition/App.jsx"
import "./sections/user-acquisition/style.css"
import MoreWaysToGrow from "./sections/more-ways-to-grow/App.jsx"
import "./sections/more-ways-to-grow/style.css"
import AgentWorkspace from "./sections/agent-workspace/App.jsx"
import "./sections/agent-workspace/style.css"
import SdkIntegrationSetup from "./sections/sdk-integration-setup/App.jsx"
import "./sections/sdk-integration-setup/style.css"
import ReliabilityAndCompliance from "./sections/reliability-and-compliance/App.jsx"
import "./sections/reliability-and-compliance/style.css"
import Integrations from "./sections/integrations/App.jsx"
import "./sections/integrations/style.css"
import CustomerStories from "./sections/customer-stories/App.jsx"
import "./sections/customer-stories/style.css"
import RevenueosClosingCallTo from "./sections/revenueos-closing-call-to/App.jsx"
import "./sections/revenueos-closing-call-to/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default () => (
  <>
    <div className="revenueos-for-subscription-root"><RevenueosForSubscription /></div>
    <div className="trusted-by-app-publishers-root"><TrustedByAppPublishers /></div>
    <div className="built-for-every-team-root"><BuiltForEveryTeam /></div>
    <div className="the-sdk-and-backend-that-root"><TheSdkAndBackendThat /></div>
    <div className="adapty-at-scale-root"><AdaptyAtScale /></div>
    <div className="build-and-test-your-purchase-root"><BuildAndTestYourPurchase /></div>
    <div className="pricing-call-to-action-root"><PricingCallToAction /></div>
    <div className="see-revenue-in-real-time-root"><SeeRevenueInRealTime /></div>
    <div className="glam-ai-testimonial-root"><GlamAiTestimonial /></div>
    <div className="user-acquisition-root"><UserAcquisition /></div>
    <div className="more-ways-to-grow-root"><MoreWaysToGrow /></div>
    <div className="agent-workspace-root"><AgentWorkspace /></div>
    <div className="sdk-integration-setup-root"><SdkIntegrationSetup /></div>
    <div className="reliability-and-compliance-root"><ReliabilityAndCompliance /></div>
    <div className="integrations-root"><Integrations /></div>
    <div className="customer-stories-root"><CustomerStories /></div>
    <div className="revenueos-closing-call-to-root"><RevenueosClosingCallTo /></div>
    <div className="footer-root"><Footer /></div>
  </>
)
```
3. Install the npm packages the section files import that my project lacks.
4. Scope every section's CSS. This is required: each stylesheet sets global body, html and * rules and reuses class names (.primary, .hidden) that collide across sections. In each section's CSS files, wrap everything except @font-face and @keyframes in `@scope (.<folder>-root) { ... }`, change html, body and :root selectors to :scope, prefix @keyframes names (and their uses) with the folder name, and give each wrapper `isolation: isolate` so layers with a negative z-index stay above its background.
5. If my project uses Tailwind or another CSS reset, it strips browser defaults the section relies on (list markers, heading sizes, margins, img max-width). Restore them inside the wrapper, for example `:where(.<folder>-root) :where(ol, ul) { list-style: revert; margin: revert; padding: revert }`.
6. `?raw` imports (import markup from "./hero.html?raw") only work in Vite. Elsewhere, turn each such file into a JS module that exports its contents as a string, or use the bundler's raw loader.
7. In a TypeScript project, enable "allowJs" (or rename the .jsx files to .tsx). In Next.js, add "use client" to the section components and load them with next/dynamic and ssr: false if they touch window or document.
8. Open the page and compare each section with its screenshot side by side; fix every difference.

## 1. RevenueOS for subscription apps

Folder: src/sections/revenueos-for-subscription/, wrapper class: revenueos-for-subscription-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/01-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=7fa501d03c798f3bcda189312eb051d3cd70b0e2a1e18f33e19afd64f10a8d8a&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-revenueos-for-subscription-apps.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/01-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/01-section/preview.html

## 2. Trusted by app publishers

Folder: src/sections/trusted-by-app-publishers/, wrapper class: trusted-by-app-publishers-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/02-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=bc133be1fad988211ab8c528f17fd34d0172606928c3780652b07c4bec5c5902&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-trusted-by-app-publishers.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/02-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/02-section/preview.html

## 3. Built for every team

Folder: src/sections/built-for-every-team/, wrapper class: built-for-every-team-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/03-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=fe1bad499b2caf5cf09c9c35aae00b1140a345fd2916d93e8178b019607a4815&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-built-for-every-team.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/03-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/03-section/preview.html

## 4. The SDK and backend that keep up with every store

Folder: src/sections/the-sdk-and-backend-that/, wrapper class: the-sdk-and-backend-that-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/04-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=b2a09cd5918f6e315831a4a0d00b026b3896b621b2cc0496dd73770834bcca6b&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-the-sdk-and-backend-that-keep-up-with-every-store.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/04-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/04-section/preview.html

## 5. Adapty at scale

Folder: src/sections/adapty-at-scale/, wrapper class: adapty-at-scale-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/05-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=acc933af65ed9ec93c1a0397dc4c0aec2c76c1a76c91a566ddc7417ed7466afc&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-adapty-at-scale.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/05-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/05-section/preview.html

## 6. Build and test your purchase flow without app updates

Folder: src/sections/build-and-test-your-purchase/, wrapper class: build-and-test-your-purchase-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/06-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=c9bc4069f20e3ebb7410b98e72bdb14af3f6e10ce0c136bbcc220ca33e316649&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-build-and-test-your-purchase-flow-without-app-updates.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/06-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/06-section/preview.html

## 7. Pricing call to action

Folder: src/sections/pricing-call-to-action/, wrapper class: pricing-call-to-action-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/07-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=1cd313fa6337dd9b9c9f51aeb79a1eb6ab0afd168a858de85c84924a549972e3&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-pricing-call-to-action.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/07-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/07-section/preview.html

## 8. See revenue in real time. Predict where it goes next

Folder: src/sections/see-revenue-in-real-time/, wrapper class: see-revenue-in-real-time-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/08-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=0e452a96fc4cd52ab46feffff138f91c9ca06bd1fbb012469f7c048c37acc900&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-see-revenue-in-real-time-predict-where-it-goes-next.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/08-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/08-section/preview.html

## 9. Glam AI testimonial

Folder: src/sections/glam-ai-testimonial/, wrapper class: glam-ai-testimonial-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/09-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=4d382bedb538a5687de346fd9c70762a1f13ba6eb3b894208791a9c5b04a758e&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-glam-ai-testimonial.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/09-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/09-section/preview.html

## 10. User acquisition

Folder: src/sections/user-acquisition/, wrapper class: user-acquisition-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/10-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=ea5ffca4df2dd1ccf57aed6b360946176ba439ee2c5665bff24d79dc3028e950&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-user-acquisition.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/10-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/10-section/preview.html

## 11. More ways to grow

Folder: src/sections/more-ways-to-grow/, wrapper class: more-ways-to-grow-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/11-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=03b038d527fbd7878b938e10456925491b7182b0933f32a454142a6f1e03ffb3&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-more-ways-to-grow.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/11-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/11-section/preview.html

## 12. Agent workspace

Folder: src/sections/agent-workspace/, wrapper class: agent-workspace-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/12-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=21282946079235aca2d22e467a7a8501a9953f43327a5a0aa77fc63d3c094dcc&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-agent-workspace.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/12-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/12-section/preview.html

## 13. SDK integration setup

Folder: src/sections/sdk-integration-setup/, wrapper class: sdk-integration-setup-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/13-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=09186bffcfbae2eb115dfeadb8e12af7c0d5060f89e14bd5393d55236f94fb5a&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-sdk-integration-setup.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/13-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/13-section/preview.html

## 14. Reliability and compliance

Folder: src/sections/reliability-and-compliance/, wrapper class: reliability-and-compliance-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/14-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=7326875da1d764284da3380e834c327b5aba4e8879f3717e85630fc620bf222a&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-reliability-and-compliance.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/14-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/14-section/preview.html

## 15. Integrations

Folder: src/sections/integrations/, wrapper class: integrations-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/15-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=737fc9a59301f052c7a13083aa7dfd335956c62b43caea35b525546c2a7b49df&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-integrations.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/15-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/15-section/preview.html

## 16. Customer stories

Folder: src/sections/customer-stories/, wrapper class: customer-stories-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/16-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=7063356aaf22edc714a30c59ad48fc802aab4dbcafdc0c8fd0215a88fa2513bd&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-customer-stories.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/16-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/16-section/preview.html

## 17. RevenueOS closing call to action

Folder: src/sections/revenueos-closing-call-to/, wrapper class: revenueos-closing-call-to-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/17-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=397e20d92873d1c81e89bbd97222591db994f88fc87c60597c179f7af33563a4&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-revenueos-closing-call-to-action.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/17-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/17-section/preview.html

## 18. Footer

Folder: src/sections/footer/, wrapper class: footer-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/18-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261231%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261231T163343Z&X-Amz-Expires=3600&X-Amz-Signature=00187a8e993114a84a51f42be6271f6d18c59f55fdabfdd9b7958f4c2a8983cb&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22adapty-footer.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/18-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7dea53133f8f1d60bb7a847b7e3cf90df29482d7d9f54496f80e37bc60983fdc/18-section/preview.html

The source links open for 1 hour. If one has expired, ask me to copy this prompt again (or call get_site_section again); it costs nothing more. If you cannot download these URLs, ask me to attach the ZIPs. Do not invent missing source or assets.