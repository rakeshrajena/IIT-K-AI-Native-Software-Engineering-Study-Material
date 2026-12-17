# Session Q&A — Mined Index (MD)

Text extracted from session **Q&A PDFs** across all root module ZIPs. Use with track notes and to build extra MCQ sets.

**PDFs processed:** 14

## File index

- `exam_prep/extracted/Accessible_Component_Systems__WCAG_2_1_AA_Compliance/Q-A-1st-Aug-2026.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Accessible_Component_Systems__WCAG_2_1_AA_Compliance__Q-A-1st-Aug-2026.txt` (3279 words)
- `exam_prep/extracted/Context_Engineering__Multi_Tenant_Retrieval__GraphRAG/Q-A-AI-Native-28-Nov.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Context_Engineering__Multi_Tenant_Retrieval__GraphRAG__Q-A-AI-Native-28-Nov.txt` (2602 words)
- `exam_prep/extracted/Customer_Portal_UI_Integration__Audit__Architecture_Clinic/Q-A-5th-Sep-.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Customer_Portal_UI_Integration__Audit__Architecture_Clinic__Q-A-5th-Sep-.txt` (734 words)
- `exam_prep/extracted/FastAPI_Architecture__Pydantic_Validation__REST_API_Design/Q-A-12-Sep.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__FastAPI_Architecture__Pydantic_Validation__REST_API_Design__Q-A-12-Sep.txt` (2952 words)
- `exam_prep/extracted/Foundation_Models__Token_Economics__AI_Pair_Programming/Q-A-AI-Native-18th-July.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Foundation_Models__Token_Economics__AI_Pair_Programming__Q-A-AI-Native-18th-July.txt` (7589 words)
- `exam_prep/extracted/Framework_RAG__Abstraction_Layer_Design__Vector_Storage/Q-A-C1-Native-21-Nov-.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Framework_RAG__Abstraction_Layer_Design__Vector_Storage__Q-A-C1-Native-21-Nov-.txt` (1607 words)
- `exam_prep/extracted/LLM_SDK_Integration__Streaming_and_Structured_Outputs/Q-A-19th-Sep.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__LLM_SDK_Integration__Streaming_and_Structured_Outputs__Q-A-19th-Sep.txt` (2446 words)
- `exam_prep/extracted/Multimodal_Document_Processing__Indian_OCR__Cost_Instrumentation/Q-A-3-Oct.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Multimodal_Document_Processing__Indian_OCR__Cost_Instrumentation__Q-A-3-Oct.txt` (3052 words)
- `exam_prep/extracted/No_Framework_RAG__SDKs__Document_Processing__Chunking_Strategies/Q-A-14-Nov-.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__No_Framework_RAG__SDKs__Document_Processing__Chunking_Strategies__Q-A-14-Nov-.txt` (1252 words)
- `exam_prep/extracted/Portal_Integration__Data_Sensitivity__DPDP_Foundations/Q-A-10-Oct.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Portal_Integration__Data_Sensitivity__DPDP_Foundations__Q-A-10-Oct.txt` (2645 words)
- `exam_prep/extracted/PostgreSQL_Data_Layer__OAuth__AI_Assisted_Schema_Design/Q-A-8th-Aug-Session.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__PostgreSQL_Data_Layer__OAuth__AI_Assisted_Schema_Design__Q-A-8th-Aug-Session.txt` (6236 words)
- `exam_prep/extracted/Real_Time_Streaming_Interfaces__WebSockets__AI_Powered_UI/Q-A-Doc.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Real_Time_Streaming_Interfaces__WebSockets__AI_Powered_UI__Q-A-Doc.txt` (4958 words)
- `exam_prep/extracted/Search_Foundations__Embedding_Models__Retrieval_Strategy_Selection/31-Oct-Q-A.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Search_Foundations__Embedding_Models__Retrieval_Strategy_Selection__31-Oct-Q-A.txt` (2969 words)
- `exam_prep/extracted/Test_Coverage__CI_CD_Pipelines__Vercel_Deployment/Q-A-29-Aug-Session.pdf` → `exam_prep/sources/qa_text/exam_prep__extracted__Test_Coverage__CI_CD_Pipelines__Vercel_Deployment__Q-A-29-Aug-Session.txt` (2142 words)

---

## Q-A-1st-Aug-2026.pdf

*Source:* `exam_prep/extracted/Accessible_Component_Systems__WCAG_2_1_AA_Compliance/Q-A-1st-Aug-2026.pdf`

Question                                                                            Answer
                                                                          With Tailwind you still have one small CSS file, but it only contains Tailwind's @tailwind
            Don't we have a seperate css in this case?
                                                                          base/components/utilities directives. You stop/don’t write custom class definitions in it.
 but isn't tailwind.css is just a reductancy/de-evolution, i mean, if                       Tailwind can feel like putting styling back into HTML.
css was created to move styling from html code to seperate code
components, then doesn't tailwind does the opposite? we declare            But it uses small, reusable utility classes instead of custom CSS. This can make styling
                  the style within the structure(divs)                              faster and more consistent, though the HTML may become crowded.
Utility first design provide more flexibilty, however if I want similar
stylings across the headers . In place of just using a single class
 across, I need to visit all headers across pages and modify. Is          Yes that's exactly what design tokens (CSS variables) and Tailwind's theme config solve.
 there a way I can still use utility but can have single source for
                             certain blocks
                                                                          shadcn/ui copies the component code into your project, so you own and can edit it. But it
                                                                                still uses npm packages like React, Tailwind, and icons, which are stored in
So if we use shadcn/ui we don't need node modules at all or they                                              node_modules.
                         work together
                                                                               So, shadcn/ui reduces dependency on a separate UI library—it doesn’t remove
                                                                                                            node_modules
                                                                                                               Mostly correct.

                                                                           shadcn/ui provides styled components using Tailwind CSS, and many components use
                                                                                                   Radix UI for accessibility and behavior.
  Sahdcn UI - if we use it ---> then not to think of Radix right ?
                                                                          You usually use shadcn/ui directly, so you don’t need to work with Radix manually. Think
  Shadcn UI is on top right --- combination of tailwind + Radix
                                                                                                                   of it as:

                                                                                                     Radix = behavior and accessibility
                                                                                                             Tailwind = styling
                                                                                        shadcn/ui = ready-to-customize components combining both
               can shadcn be used in react native?                                For React Native you'd look at alternatives like NativeBase or Tamagui.
                                                                                           They are similar in purpose, but not exactly equivalent.

                                                                                  NativeBase/Tamagui: installable UI libraries with prebuilt components.
        is nativebase and tamagui equivalent to shadcn?
                                                                             shadcn/ui: copies component code into your project, so you own and customize it.
                                                                            Tamagui is the closest for React Native, while NativeBase is more like a traditional UI
                                                                                                             component library.
                                                                      Gluestack UI, NativeBase, and Tamagui are similar because they provide reusable UI
               so its gluestack n these are similar
                                                                                                 components for React Native.
When I create lot of CVA i there a way to make sure that bundle      cva itself just produces class strings, so unused variants never make it into the final CSS
           only ships the ones I used in my code??                                                               bundle
                                                                      No — there's no automatic detection. The relationship is established explicitly through
  does it automatically detect that CardHeader is a kindof child
                                                                      React Context: the <Card> parent creates and provides a context, and <CardHeader>,
               component of Card component?
                                                                                                <CardFooter> etc. consume it.
                                                                      For a company-level shared library, MUI or Chakra are actually the better fit — they're
 If we plan to build reusasble component library at company level       designed to be consumed as an npm package across multiple apps. shadcn/ui's
that can be resused by all other applications... can shadcn or MUI   copy-paste model works against you here, since every app would own its own copy and
                               Chakra                                 keeping them in sync becomes a maintenance burden. You'd essentially be rebuilding
                                                                                                   what MUI already solves.
                                                                      shadcn/ui gives you the actual component code inside your project. You can change it
                                                                                      however you want, but you must maintain it yourself.
can you please explain shadcn ui vs full component library (mui)
                                                                     MUI is a ready-made library installed as a dependency. You use its components through
                           again?
                                                                                             APIs, and the library handles updates.

                                                                                 In short: shadcn gives you the code; MUI gives you the package.
                                                                     Yes, for components built with Radix UI. They inherit Radix’s accessibility features, such
                                                                                          as keyboard navigation and ARIA behavior.
   are shadcn ui components also accessible and inherit radix
                    accessibility properties?
                                                                       However, not every shadcn/ui component uses Radix, so accessibility can vary. You
                                                                                           should still test your final implementation.
                                                                     You can get the component source code from the shadcn/ui website or install it using the
                                                                                                        shadcn CLI.
  shadcn UI component source code can be downladed from
where? and can be copied to user projet right then AI can modify     The code is copied into your project, usually inside a components/ui folder. After that, you
                  those source files right?                                  own the files, so you—or an AI coding tool—can modify them directly.

                                                                                     Just remember to review and test any AI-made changes.
                                                                           Best way - Use shadcn/ui for components you need to customize heavily.
     By copying the code directly from repo , may add more
                                                                          Use a traditional library like MUI for components you want maintained for you.
   maintainabilty developer side. Mean if any security issues
                                                                               Track the original shadcn source and regularly check for updates.
reported its overburden developer and may loose the community
                                                                                               Keep shared components in one place.
      contributions. Suggest what should be the best way
                                                                                     Review dependencies and run security checks regularly
                                                                   Think of them as increasing strictness — A is the bare minimum (e.g. alt text on images),
          Hows does these levels differ? A, AA, AAA?               AA adds contrast ratios, full keyboard support, and visible focus indicators, and AAA goes
                                                                         furthest with stricter contrast (7:1), no time limits, and sign language support.
is there an LTS vs frontrunner variation when it comes to WCAG
                                                                      AA is the practical target; AAA is often too costly to apply across an entire product.
               and AA or do we use the default?
                                                                      Regulations kick in for publicly accessible digital services like government websites,
    its a choice of the users to use a system, where does the                             e-commerce, banking, healthcare platforms.
                  regulation actually takes effect.
                                                                          If your product serves the general public, you're legally required to meet AA.
                      what is 4:5:1 ratio?                                               please listen to the lecture, it will be discussed
                                                                                WCAG is mainly a set of accessibility guidelines, not a test tool.

                                                                                                  You can test it using tools like:

                                                                                                        axe DevTools
For WCAG do we have some validation tests to implement it or is
                                                                                                         Lighthouse
               it just a standard document?
                                                                                                            WAVE
                                                                                                    Keyboard-only testing
                                                                                                       Screen readers
                                                                    These tools find many issues, but manual testing is

_… truncated (40594 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Accessible_Component_Systems__WCAG_2_1_AA_Compliance__Q-A-1st-Aug-2026.txt`)_

---

## Q-A-AI-Native-28-Nov.pdf

*Source:* `exam_prep/extracted/Context_Engineering__Multi_Tenant_Retrieval__GraphRAG/Q-A-AI-Native-28-Nov.pdf`

Question                                                                      Answer
                                                                                     Generally, it can't. But it depends on the access-control policies
     In shared architecture --> Tenant A can get data of Tenant B right ?              defined; if cross-tenant access is permitted by the policies,
                                                                                                   Tenant A can access Tenant B's data.
          how about same db with different tables for each tenant ?                                  example can be enteprise Saas
                                                                                     it is thecomponent responsible for managing the overall platform
           what is the central management plane? is it a harness?                       and its tenants, rather than executing the actual retrieval and
                                                                                                          generation for every query.
                                                                                          dedicated DB per tenant does not imply dedicated app
    in option 3, these are app instances , right ? sahring the same image
                                                                                           instances., we can structure the services accordingly
In ALL of these architectures, the application still needs custom logic in place
   to check if the respective user is authorized to access the passed tenant                         Sir is taking you through this now
                                      right?
                                                                                        Do not cache solely on the query embedding or semantic
                                                                                                                similarity.
           Sir, how can we prevent Unscoped Semantic Caching?
                                                                                           Include tenant identity in the cache namespace/key.
 even for the siloed architecture/? then what is the point of siloing in the first    Siloing protects the underlying data and resources at the layer
                                     place?                                                               where it is implemented.
                                                                                        Not inside LlamaIndex itself. LlamaIndex is a framework that
                                                                                        calls a database; it is not a database, so it has no row-level
                                                                                          security of its own. But if LlamaIndex stores its vectors in
                                                                                            PostgreSQL with pgvector, RLS still works, because
 RLS can it be configured in lamma index? if we are using lamma index in
                                                                                      PostgreSQL enforces it on every query LlamaIndex sends. We
 embedding and retrieval process? can we grant access to rows in table in
                                                                                      enable RLS on the table LlamaIndex uses, tag each chunk with
                               lamma index?
                                                                                     its tenant, and let each hospital's searches run as that hospital's
                                                                                       database role. With other vector stores that have no RLS, we
                                                                                            can only use LlamaIndex's metadata filters, which is
                                                                                                            application-level filtering
                                                                                          A policy is a conditional rule defined in PostgreSQL to
                what are the policies ? is it a if else condition?
                                                                                           determine which rows a user can access or modify.
                                                                                      Yes, RLS is possible, but configure the RLS policies directly in
  if we are configuring PostgreSQL(pgvector) with lammaindex framework,                  PostgreSQL, not through LlamaIndex APIs. LlamaIndex
                  then through framework RLS is possible?                               executes retrieval queries, and PostgreSQL automatically
                                                                                                    enforces the configured policies.
                                                                                    by "applied models" they mean applying security policies to
  Do the "applied models" here mean applying the policies to Embedding             models, they might instead be referring to model governance,
                                Models?                                            access policies, deployment policies, or model selection per
                                                                                               tenant—which is a different concept.
 please correct me, we just discussed about isolation of different orgs data,
                                                                                    RLS adds a database-enforced safeguard. And for the LLM,
but with RLS, why do we need to isolate them, we can have an entire db and
                                                                                   access control is implemented outside the model—at retrieval,
 segment orgs based on org ids. or is the isolation specifically for llms? but
                                                                                     policy enforcement, context assembly, caching and other
  with RLS, it seems to tedious to isolate data, can llms have mechanism
                                                                                                       data-access boundaries.
                               similar to RLS?
                                                                                      Instead of assigning a single global role to each user, maintain
    I work on health care project where a user in single tenant might have
                                                                                        permission mapping tables containing user IDs, roles, and
different role for different entity (disease level role, hospital level role, region
                                                                                           scopes (e.g., disease, hospital, and region), and use
     level role), how this custom permission model can be handled in this
                                                                                     Role-Based Access Control and Attribute-Based Access Control
                                       context?
                                                                                                   to enforce fine-grained permissions.
                                                                                  Yes the impact is not inherently significant. It depends primarily
   does enabling the RLS or other grant permissions impact the db query              on how the policies are implemented, how complex the
                             performance ??                                        authorization conditions are, and whether the database can
                                                                                                     optimize those conditions.
                                                                                   PostgreSQL RLS is a relational database security mechanism;
                                                                                  a vector database does not necessarily have an equivalent RLS
                                                                                  mechanism. It depends on which vector database you're using.

                                                                                  In a RAG architecture, vector data is usually accessed through
   These constaints on the table are for postgres . how about the data on
                                                                                  a vector-store API, and security is often implemented through a
                                vector DB?
                                                                                                           combination of:
                                                                                        - Native tenant isolation / namespaces / collections.
                                                                                                          - Metadata filters.
                                                                                        - Database-level access controls, where supported.
                                                                                          - Application-level authorization before retrieval
 where it is configured that e.g. perticular doctor from hospital B will modify   That is configured in the authorization layer and enforced at the
                     records of hospital B in shared table                                                data-access layer.
                                                                                 Not necessarily. It depends on which PostgreSQL integration
                                                                                you are using in LlamaIndex and whether you are creating the
                                                                               database schema yourself or allowing the integration to manage
                                                                                                              it.
     if we used lamma index framwork and configured PostgreSQL with
   lammaindex API but do we still require schma (table) to be created for      If you use LlamaIndex with PostgreSQL/pgvector, there are two
               PostgreSQL through sql alchemy via alembic?                                            separate concepts:
                                                                                - LlamaIndex API: handles embedding, indexing, retrieval and
                                                                                               interaction with the vector store.
                                                                                 - Database schema: the actual PostgreSQL tables, columns,
                                                                                   indexes, constraints and policies where the data is stored.
                                                                                   Managed Identity answers: "Which application/workload is
                                                                                  connecting to the database?" It does not inherently answer:
   If we are using Managed Identity to connect to the DB (Password less
                                                                                "Which doctor is making this particular request?" That second
  authentication to connect to DB), how would it know the "current_user"?
                                                                                identity must be carried through your application authorizati

_… truncated (31766 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Context_Engineering__Multi_Tenant_Retrieval__GraphRAG__Q-A-AI-Native-28-Nov.txt`)_

---

## Q-A-5th-Sep-.pdf

*Source:* `exam_prep/extracted/Customer_Portal_UI_Integration__Audit__Architecture_Clinic/Q-A-5th-Sep-.pdf`

Question                                                                         Answer
                                                                              Zustand is in-memory app state (RAM; gone on refresh unless you persist).
    Could yo please explain Zustand library V/S browser indexedDB?          IndexedDB is a browser disk database that keeps data after refresh. They solve
                                                                                            different jobs; Zustand can save to IndexedDB.
  Facing an issue, I’m not able to create Gorg account with hotmail and
                                                                                                      can you try out with gmail ?
                         outlook e-mail account?
                                                                        No. TanStack Query caches data in the browser for one user's tab; Redis is a shared
         Can we use Tanstack in-place of Redis? Please explain
                                                                                         server-side store many users and servers read from.
                                                                          Redis is an in-memory data store used for caching, session storage, and fast key-
                         What is Redis used for?
                                                                                                 value lookups to speed up applications.
                                                                          You don’t rewrite localhost:3000. Deploy the app (e.g. Vercel), attach your domain,
how convert localhost:3000 URL to production systemwith specific domain
                                                                        and put the live URL in an env var like NEXT_PUBLIC_APP_URL — never hardcode
                          or production URL?
                                                                                                                localhost.
                                                                         Don’t hardcode the model in streamText(). Read the name from an env var, feature
how to implement logic where if we want to change model in streamText()
                                                                           flag, or DB, pass that into streamText({ model }), then change the value in prod
                           during production?
                                                                                                         without a code change.
                                                                          Chip Huyen’s AI Engineering is the best general book. Pair it with Designing Data-
  Any recommended books for this course? In general for AI Native SE
                                                                         Intensive Applications for data/cache, and use the Next.js + Vercel AI SDK docs for
                  topics we thru through in this course.
                                                                                              the web/agent bits — those beat most books

                                                                          TanStack + Python backend gives you full control and language flexibility for the API
      What are the tradeoff's of having React, tanstack + python VS        layer but means managing two separate deployments and no built-in SSR; Next.js
                               react+nextJS                               gives you integrated SSR/routing/API routes in one JS/TS codebase but ties you to
                                                                                      Node/Vercel-style conventions and less backend flexibility.

                                                                          Yes — Supabase is managed Postgres plus auth, storage, and APIs; you can use it
           can we use Supabase like platform's for postgress?
                                                                           instead of self-hosting Postgres when you want that bundle, not just a database.
PS C:\youtube\upgrade\05-09-2026> --typescript --tailwind --app --no-src-
                                dir --no-eslint \
                               At line:1 char:5
          + --typescript --tailwind --app --no-src-dir --no-eslint \
                                       +~
               Missing expression after unary operator '--'.
                               At line:1 char:5
          + --typescript --tailwind --app --no-src-dir --no-eslint \
                               + ~~~~~~~~~~
        Unexpected token 'typescript' in expression or statement.
+ CategoryInfo : ParserError: (:) [], ParentContainsErrorRecordException
        + FullyQualifiedErrorId : MissingExpressionAfterOperator          PowerShell treated those --flags as a new command. Put the whole thing on one line,
                                                                                starting with npx create-next-app@latest . — don’t use \ (that’s bash).
PS C:\youtube\upgrade\05-09-2026> --import-alias "@/*" --use-npm --yes
                               At line:1 char:5
                  + --import-alias "@/*" --use-npm --yes
                                       +~
               Missing expression after unary operator '--'.
                               At line:1 char:5
                  + --import-alias "@/*" --use-npm --yes
                             + ~~~~~~~~~~~~
       Unexpected token 'import-alias' in expression or statement.
+ CategoryInfo : ParserError: (:) [], ParentContainsErrorRecordException
        + FullyQualifiedErrorId : MissingExpressionAfterOperator



Stil confused about which directory to make the project in, do we make a
                                                                           see the app should be named cineseat . then put the folders inside the cineseat in the
  new directory, create next app in that directory and paste the various
                                                                                                  proper path as mentioned in the readme
               folders from each sections in that directory?
If we use another database like Oracle then also it will be integrated via Prisma does not officially support Oracle — you’d pick another ORM (or a community
   prisma? Also please show once, which part of the code needs to be              adapter). For DBs Prisma does support, you mainly change provider in
        chnaged for using Oracle data base instead of Postgresql                        schema.prisma and DATABASE_URL, not app query code.
can the lighthouse also integrated as a part of CI process so that it wont
                                                                            Yes — run Lighthouse CI in GitHub Actions and fail the job if scores drop below your
  deploy the code unless all these parameters have a certain threshold
                                                                                         floors; then don’t merge/deploy until that check is green.
                                 score?
               FOLLOW UP Question to below question:
can the lighthouse also integrated as a part of CI process so that it wont
 deploy the code unless all these parameters have a certain threshold        No — GitHub Actions cannot reach your laptop’s localhost. Start the app (or use a
                                 score?                                               preview URL) on the CI runner, then point Lighthouse at that.

             Will localhost url accessible in github actions?

---

## Q-A-12-Sep.pdf

*Source:* `exam_prep/extracted/FastAPI_Architecture__Pydantic_Validation__REST_API_Design/Q-A-12-Sep.pdf`

Question                                                                        Answer

                                                                     ORM is a way for your code to use classes and objects instead of writing SQL by hand
                                                                                — a table becomes like a class, a row becomes like an object.
                         What is ORM?
                     What is "Async support"?
                                                                       Async support means the program can wait for slow work (like a database) without
                                                                                  freezing, so it can handle other requests at the same time.


                                                                     No. TypeScript becomes JavaScript, not Python — you can use TypeScript for the UI
Can we use TypeScript to write or build Phython based application?
                                                                          and Python for the backend, but you don’t write a Python app in TypeScript.

                                                                     An idempotent operation means that making the same request multiple times delivers
   Please explain the "Idempotent" means wrt POST and PUT
                                                                                     the exact same server state as making it just once

                                                                      I’ll inform the team. although PATCH updates only the fields you send, not the whole
                     We have ‘Patch’ as well
                                                                                 record. PUT usually replaces everything; PATCH is a partial update.

                                                                      They do different jobs. FastAPI() creates your web app (the thing that handles HTTP
     what is difference between exec() call and FastAPI() call        requests). exec() runs a statement or command (often SQL) — it does not create an
                                                                                                               API.

                                                                     Yes — same idea. Both check that data matches a shape (types, required fields). Zod
                Is pydantic similar to zod in nextjs?
                                                                       is TypeScript (Next.js); Pydantic is Python. Neither talks to the database by itself.

                                                                     Web App is the final application containing the frontend, backend and middleware but
          We can create Web App via FastApi is it true?              FastAPI is used to create APIs which communicate with the backend to show results
                                                                                                   using an UI i.e. the frontend

                                                                         Grouping data means creation of entities for which information can be grouped
              I am unable to understand Group Data
                                                                                together like for a User we can store username, age, name, etc.

                                                                     Partly. Both cut boilerplate (constructor, equals, printable form). They are not the same
  Does dataclass follow similar encapsulation techniques which
                                                                     as Java encapsulation — Python dataclasses usually expose fields directly, not private
                      lombok offers in Java
                                                                                                          fields with getters.

                                                                     Native Python (from dataclasses import dataclass, since 3.7). FastAPI did not invent it;
     is “dataclass” a FastApi feature or native Python feature?
                                                                           FastAPI more often uses Pydantic models, but can accept dataclasses too.
It means we can write only backend code in fast api for frontrend we   Mostly yes. FastAPI is for the API (backend). The UI is usually React, Next.js, or Vue.
                 have to use to other tech stack?                       You can serve simple HTML from FastAPI, but a rich frontend is a separate stack.

                                                                        Yes. It’s related values packed together, like one object with fields — not a special
               Is Group Data basically like an object?
                                                                                       FastAPI type, just a bundle of data treated as one thing.
                                                                         Give it a default, usually None: email: str | None = None. Put optional fields after
            How to make optional param in “dataclass”?
                                                                                                             required ones.
   if we are giving name=value while passing params.. does the          No. With name=value, order does not matter. Order only matters for positional args
                       sequence important ?                                                              like User("Ada", 30).

                                                                        It keeps related fields together so you don’t pass a long list of loose arguments. One
                   What does Group Data solve?
                                                                                     object travels as a unit — easier to reuse, read, and validate.

                                                                        A dataclass is a Python shortcut for a class that just holds data. You list typed fields;
                        What is dataclass?
                                                                                 Python auto-makes the constructor, equals, and a printable form.

   Will we have to use both pydantic along with dataclass to get       No Pydantic is an enhancement over general dataclass where type checking and other
                   features of dataclass as well?                                     features/advantages with respect to FastAPI are provided

           From where we import or get refrence “Field”?                                       It's present as part of Pydantic package
                                                                                     On the field, attach a regex. Pydantic/FastAPI: email: str =
How we can write custom regular expression ? especiall to validate
                                                                       Field(pattern=r"^[^@]+@[^@]+\.[^@]+$"). Zod: z.string().regex(/.../). If it doesn’t match,
                       request-payload?
                                                                                                        the request is rejected.

                                                                       Yes, plus more. Pydantic also holds fields and builds an object like a dataclass, and it
       so pydantic provides features provided by dataclass?
                                                                             validates types and rules. A dataclass does not validate request payloads.

                                                                       REST is a software architectural style, while RESTful describes an API or web service
              What does REST and RESTful mean?
                                                                                                that actually implements that style.

                                                                       Use REST when a client (web, mobile, or another service) talks to your backend over
                Where and when do we use REST?                          HTTP: GET to read, POST to create, PUT/PATCH to update, DELETE to remove.
                                                                                      That’s the usual style for FastAPI and Next.js APIs.

                                                                       Yes. Each service can be a small FastAPI app with its own API and database. FastAPI
             Can we build microservices with FastAPI?
                                                                              does not split the app for you — you still choose the service boundaries
                                                                             FastAPI is faster to build and fits Python/AI well; Spring Boot is stronger for big
     Most of the enterprise apps use springboot framework for
                                                                          enterprise (security, transactions, Java hiring, long-term ops). Pick FastAPI when the
microservices architecture what are the trade off to make to choose
                                                                           team is Python and speed-to-ship matters; pick Spring when the company already
                              fast api
                                                                                                             runs Java at scale.
                                                                          The editor is using a different Python than the one where FastAPI is installed. Pick the
                    Import "fastapi" could not be
                                                                               venv interpreter (where you ran pip install fastapi), or install FastAPI in the
             resolvedbasedpyrightreportMissingImports
                                                                                                       environment the editor is using.

       where can I get the codebase being shared on screen?                                                  informed the team

                                                                       For a POC, yes — enough. FastAPI can do JWT, OAuth2, API keys, HTTPS, and
Does the fast api still support all the features provided by springboot
                                                                     CORS. It is not a full copy of Spring Security; you add libraries instead of getting that
               for a proof of concept in securing api's
                                                                                                        whole suite built in.
                                                                       Yes — that’s Python, not a FastAPI extra. Inherit with class Child(Parent):. For an
   Can we create interface and extends and inherit existing class in
                                                                      interface-like contract use ABC or Protocol. There is no Java interface / implements
                              FastApi?
                                                                                                             keyword.
                                                                     Script: python filename.py. FastAPI: uvicorn main:app --reload (main is the file, app is
     Can you put in the command to execute the python code >
                                                                                                      the FastAPI() variable).
                                                                      Write it on the Pydantic request model (or Body()). FastAPI turns that into Swagger.
In swagger how to show sample payload to the user… where will that
                                                             

_… truncated (32818 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__FastAPI_Architecture__Pydantic_Validation__REST_API_Design__Q-A-12-Sep.txt`)_

---

## Q-A-AI-Native-18th-July.pdf

*Source:* `exam_prep/extracted/Foundation_Models__Token_Economics__AI_Pair_Programming/Q-A-AI-Native-18th-July.pdf`

Question                                                                                                                  Answer
                                                                                                                         The closed weights are fixed. The pre-trained model parameters cannot be inspected or modified by users. The
                                          what is closed weigths vs open?
                                                                                                                        open weights are publicly available model parameters that can be downloaded, fine-tuned, and run independently.
                                                                                                                         Measure an LLM by evaluating it on standardized benchmark datasets and comparing metrics such as accuracy,
                           How can we measure Benchmark scores of individual LLMs ?
                                                                                                                                                                 latency, throughput, and cost.
                                                                                                                        A foundation model is a broad, general-purpose pretrained model that can support multiple tasks, while an LLM is a
                What is the difference between Foundational Model and Large Language Models?
                                                                                                                                      foundation model specifically designed to understand and generate human language.
                                                                                                                           Model weights are like the model’s learned “memory” or adjustable settings that help it recognize patterns and
                                     What do you mean by weights of models?
                                                                                                                                                                        produce answers.
                   In this exective course, will we use Open Weight models or Frontier models?                                                                             Frontier models
                                                                                                                        Often yes. The specialized models are created by fine-tuning or otherwise adapting a frontier foundation model for a
                         are specialized ones build on top of frontier ones with fine tuning?
                                                                                                                                                  specific domain or task, though some are trained from scratch.
                                                                                                                         Claude Opus: Anthropic’s most capable model family, suited to complex reasoning, coding, and difficult analysis.
                                             opus, hiku febble detials?
                                                                                                                             Claude Haiku: A smaller, faster, and generally cheaper model, suited to high-volume, low-latency tasks.
the 'frontier" model list is dated. with the speed at which evolutions are coming out weekly, will we be keeping pace        rontier models evolve rapidly, any model list can become outdated quickly; it is better to treat examples as
                                                      in this course?                                                              time-specific and check current provider announcements or benchmarks for the latest models.
                                                                                                                        percentage of benchmark questions each model answered correctly—for example, GPT‑4.1’s 90% on HumanEval
                       Sir, what are these percentages in the capability benchmarks table?
                                                                                                                                           means it successfully completed about 90% of the 164 coding problems.
                                                                                                                           We should compare the latest models for current relevance, but benchmark results may lag because models,
                                 Hi. Why are we not comparing the latest models?
                                                                                                                                 versions, access, evaluation setups, and reliable test results are not updated simultaneously.
                                                                                                                             MMLU and HumanEval are benchmark datasets and evaluation suites, not models, used to measure the
                           MMLU, HumanEval - these are again models used for Eval?
                                                                                                                                         performance of AI models on knowledge and coding tasks, respectively.
     Why do LLM providers have different pricing for input and output tokens? What is it that output tokens are          Output tokens cost more because generating them requires step-by-step computation for each token, while input
                                                   expensive?                                                                        tokens can often be processed more efficiently in parallel and may benefit from caching.
                                                                                                                          You can benchmark an LLM by running it on standardized datasets from Hugging Face, LMSYS Chatbot Arena,
                Capablity: How can we do benchmarking? or Where can we find this benchmarks?
                                                                                                                            HELM, Papers with Code, and provider documentation, then comparing accuracy, latency, cost, and safety.
                                                                                                                           Yes—MMLU is becoming saturated, so newer benchmarks such as GPQA Diamond (expert-level reasoning),
         Isn't MMLU becoming saturated as a benchmark? because every model now scores above 90%?
                                                                                                                          SWE-bench Verified (real-world software engineering), and ARC-AGI-2 (novel abstract reasoning) provide more
               GPQA Diamond, SWE-bench Verified, and ARC-AGI-2, What about these benchmarks?
                                                                                                                                                             challenging and informative evaluations.
                                                                                                                        Evaluate the agent using task success rate, factual accuracy, tool-call correctness, safety, latency, cost, and human
                  We have agents configured in pipeline, how can we evaluate its performance !
                                                                                                                                                         review on representative real-world test cases.
                                                                                                                         For automotive software, use a strong coding/reasoning model—such as Claude Opus/Sonnet, GPT‑5, or Gemini
        for automotive SW code generation, requirement analysis, validation what LLM model is suitable?                   Pro—with RAG and human verification, while validating against ISO 26262, ASPICE, MISRA, and cybersecurity
                                                                                                                                                                          requirements.
 can we create our own benchmark test for domain specific knowlegde? and suppose we use a fine tunned model
                                                                                                                        Yes, you can create a domain-specific benchmark, but AI-generated test data alone is not sufficient for trustworthy
   for an app related to healthcare, but we are testing the model on ai generated data, will this model results be
                                                                                                                              healthcare evaluation because it may contain errors, bias, and overlap with the model’s training data.
                   trustable? or will there be baised as a lot of models are trained on same data?
                                                                                                                             Server-hosted usually means running on a dedicated or on-premises server, while cloud-hosted runs on
   Is there a difference between server hosted and cloud hosted? WHat does hostinger provide among the two?               provider-managed, scalable infrastructure; Hostinger mainly provides cloud hosting and traditional shared/VPS
                                                                                                                                                                 hosting, depending on the plan.
Does context include the prompt we are giving? Like will larger prompts lead to token exhaustion? or context is only        Yes, context includes your prompt, conversation history, uploaded files, and retrieved code, so larger inputs
                                                   code base.                                                                          consume more tokens and can reduce the space available for the model’s response.
                                                                                                                        For pipeline agents, evaluate task success, factuality, tool-call accuracy, safety, latency, cost, and consistency using
                  We have agents configured in pipeline, how can we evaluate its performance !                                                                        a representative test set.

if we are using the Human Eval , do we evaluate it against the documents, won't it bloat the context so , how do we HumanEval is for standalone code generation—not document-grounded agents; evaluate against expected outputs
                                                  mitigate it up !                                                    and requirements using retrieval, chunking, summaries, metadata filters, and automated/unit tests, rather than
                                                                                                                                                        placing the entire document in the prompt.
                                                                                                                         Yes—tools such as Ragas, DeepEval, TruLens, Arize Phoenix, and LangSmith can evaluate hallucinations by
  is there any tools available to test the Hallucination ? or how to check the best model interms of Hallucination?
                                                                                                                                  checking answers against trusted reference docum

_… truncated (92658 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Foundation_Models__Token_Economics__AI_Pair_Programming__Q-A-AI-Native-18th-July.txt`)_

---

## Q-A-C1-Native-21-Nov-.pdf

*Source:* `exam_prep/extracted/Framework_RAG__Abstraction_Layer_Design__Vector_Storage/Q-A-C1-Native-21-Nov-.pdf`

Question                                                                        Answer
                                                                                     Yes. LlamaIndex and LangChain are competing, but overlapping,
                      Is Lamaindex similar to Langchain?                                frameworks for building LLM applications, particularly RAG
                                                                                                (Retrieval-Augmented Generation) systems.
                                                                                     Docling excels at layout-aware document extraction and structural
                                                                                      parsing, whereas LlamaIndex and LangChain are orchestration
Lammaindex and docling which one is good both does chunking right ? ansl also              frameworks for indexing, retrieval, and LLM pipelines.
   langchain? which of 3 is good to use can provide maximum functionality             For maximum functionality, pair Docling for accurate parsing and
                                                                                    chunking with LlamaIndex (or LangChain) to handle the downstream
                                                                                                     retrieval and generation plumbing.
  Does "clean_pages" mean the part where we handled header footer, tables
                                                                                                                     Yes
                across multiple pages, scanned pages etc?
                                                                                   Yes, LlamaIndex includes a built-in, in-memory SimpleVectorStore that is
                    Llamaindex has any vector store inbuilt?                        used by default when you create a VectorStoreIndex without specifying
                                                                                                                an external database.
                                                                                       For production, Pinecone is ideal for no-ops cloud scaling, whereas
                                                                                         pgvector is best when you already run PostgreSQL and want SQL
pgvector, pinecone and chromadb which one is good for production applications,
                                                                                      filtering without managing a separate database, Chroma is mainly for
       as if application is already using postgresql, can we use pgvector with
                                                                                    prototypes or single-node apps. Yes, you can integrate pgvector directly
                                      lammaindex?
                                                                                                     with LlamaIndex using PGVectorStore from
                                                                                                         llama-index-vector-stores-postgres
                                                                                                        We will see this in the lab practically.
                                                                                    But on a high level yes, if you pass the exact same cleaned chunks and
  Is the level of accuracy same for framework as compared to "No framework"?
                                                                                     embeddings, a framework produces the exact same retrieval accuracy
                                                                                                 because it only replaces the surrounding plumbing.
                                                                                     If you are talking about the embedding model there is no better option
I’m running a custom multi-model AI agent on a $6 DO VPS (1 GB RAM) where I than this as the embed vector size differes for each model, and based on
   currently re-embed my documents for every new model, so I want to know if                                        that it retrives.
   there's a better way to handle this—along with how much RAM a lightweight       1GB ram is too tight to run standard PyTorch+ sentence-transformer as it
  embedding engine takes, how open-source accuracy compares to commercial                                      consimes a lot of RAM.
                  embedders, and any golden rules I should follow?                   Throughout the session we discuss about the golden rules you should
                                                                                                                        follow.
                                                                                   Yes — you can implement a hot/warm/cold tiering strategy for your vector
is there an option to archive low retrieved vectors in order to save space/ enable
                                                                                       store, based on retrieval frequency and recency, rather than treating
                      faster retrieval of frweuqntly asked vectors
                                                                                                                every vector equally.
                                                                                    Yes — chunking through a framework such as LlamaIndex can be more
                                                                                      sophisticated than the basic no-framework chunking we implemented,
 Will chunking be more accurate using framework since in No Framework for          particularly if our earlier implementation simply split text by token count or
chunking we did not store all the relationships, hierarchy which node contains?        character count. But the framework itself doesn't automatically make
                                                                                   chunking more accurate. The difference is in the structures and metadata
                                                                                                                     we preserve.
                                                                                   Yes. In LlamaIndex, a Node ID is generally auto-generated by default, but
                      is this Id - Node id, auto-generated?
                                                                                                          you can also assign your own ID.
                                                                                       The metadata isn't independently rediscovered for every chunk. It is
   when we say document to text node---> document means chunk data (not
                                                                                      inherited from the parent Document during node creation, unless you
    directly data from .pdf file e.g.), how metadata is mapped to text node?
                                                                                                                 change or augment it.
                                                                                     A Document holds the loaded file text plus file-level metadata, which is
                                                                                           then split into smaller chunks wrapped as TextNode objects.
   when we say document to text node---> document means chunk data (not            Each TextNode inherits that metadata dictionary along with chunk-specific
    directly data from .pdf file e.g.), how metadata is mapped to text node?                   fields (like section, page, or breadcrumb), and uses
                                                                                    excluded_embed_metadata_keys and excluded_llm_metadata_keys to
                                                                                    control which metadata keys are seen by the embedder versus the LLM.
                                                                                   Yes, LlamaIndex allows you to tune chunking via node parser parameters
          can chubking be tuned via some parameter in Llamaindex ?                 (like chunk_size and chunk_overlap on SentenceSplitter) or by swapping
                                                                                         in specialized parsers such as semantic or hierarchical splitters.
    which store would be tiering strategy (hot/warm/cold) apply for? Vector,
                                                                                           Hot/warm/cold tiering primarily applies to the vector store
                              document or index?
                                                                                   Yes, LlamaIndex automatically formats the remaining metadata keys and
   The LLM sees - is it getting derived from the metadata? automatically by               prepends them to the node's text when building the prompt
             LlamaIndex or the developer have to code for it?                         (MetadataMode.LLM), so the LLM sees them without you manually
                                                                                                               concatenating strings.
                                                                                   No, by default index.as_retriever() performs pure dense vector similarity
                      is the retriver does a hybrid search?
                                                                                                                        search
                                                                                     Yes, if you pass a Document object (whether created by Docling or a
A Document that holds the loaded file text plus file-level metadata (means laets    default reader) into a LlamaIndex node parser (like SentenceSplitter) or
    say get through docling), will be convrted into chunks by lammaindex?          directly into VectorStoreIndex.from_documents(), LlamaIndex will split it
                                                                                                          into smaller TextNode chunks.
                                                                                    Yes, configuring index.as_retriever(similarity_top_k=k) only creates and
   while retrieving shouldn't we pass the user query as well , based on that it
                                                                                     configures the retriever object you actually pass the user query when
                         should return the top-k results?
                                                                                                          calling retriever.retrieve(query)
can we use hybrid search in lammaindex --keyword search and semantic search
                                                                             Yes, LlamaIndex supports both end-to-end hybrid retrieval with reranking
 and then to use reranker all in lammaindex can it be done? does lamma index
                                                                                                and built-in retrieval evaluation
        provides evalution technique-score also MRR with golden set ?
                                                                                  Yes, a VectorStoreIndex (and its underlying vector store) handles updates
                                                                                      by upserting nodes with matching id_ values—replacing the existing
                                                                   

_… truncated (19932 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Framework_RAG__Abstraction_Layer_Design__Vector_Storage__Q-A-C1-Native-21-Nov-.txt`)_

---

## Q-A-19th-Sep.pdf

*Source:* `exam_prep/extracted/LLM_SDK_Integration__Streaming_and_Structured_Outputs/Q-A-19th-Sep.pdf`

Question                                                                          Answer
  Where can we find all the possible attributes for an .env file, is there    you can provide any. no boundation on this. Whatever you define, you can
                          any documentation?                                                               read in your project
 how then we share the contents of this file with other team members?
                                                                                                              live answered
                  The settings which is not sensitive.
The API Key provided in email is having any expiry period or we can use You can get your api key. api key key be revoked, rotate, expired etc. if you are
                      it whenever for our practice?                                                  able to use it for for, it is okay
                                                                            Groq runs models very fast so you don’t wait on slow inference. OpenRouter is
 What does Groq and OpenRouter provide? What problem doe it solve?                one API/key to many models/providers, so you don’t wire up OpenAI,
                                                                                                      Anthropic, etc. one by one.
how then we share the contents of .env file with other team members?
                                                                             It is given as .env.example file which will be converted to .env file during the
The settings which is not sensitive. If answered Live, I guess I missed it,
                                                                                                                  session
                    what is the way please mention

 Python doesnt do the pooling internally for creating HTTP connection        Python itself does not pool. One-off requests.get() (or similar) opens a new
 for HTTP calls? That means, for other external API calls (not related to    connection each time — LLM or any other API. Keep a Session / httpx.Client
LLM), everytime for each new request, new connection will be created?                       (or the SDK client) and connections are reused.

                                                                             Yes. Groq and OpenRouter both speak the OpenAI API, so reuse the OpenAI
can we also integrate grok here so that we can use models by multiple          SDK with another base URL and key. OpenRouter is the one that actually
     providers with the same sdk instead of provider based sdk?              routes many providers through that single SDK; Groq is one fast provider on
                                                                                                         the same shape.

                                                                               The SDK only talks to a model. Image APIs (OpenAI, some OpenRouter
  Can we use SDK to generate image or code files or any other docs?         models) return a picture; for code or docs the model returns text and you write
                                                                                         it to a file. Groq is chat/text, not image generation.

 can we highlight a bit on the temperature and it's result variance and
                                                                                                            will be in demos
          how we can achieve our goals based on our needs

                                                                              The SDK does not ground by itself. add RAG/tools so the model must use
              How can we ground LLM response with sdk?                      retrieved data. Structured output only shapes the reply; it does not prove the
                                                                                                                facts.
  As compared to 'ai' SDK library for all models request and response
                                                                          Not built into the official Python SDKs. Use OpenRouter or LiteLLM (OpenAI-
format through useChat() and streamText() is same but here in pyhton
                                                                           shaped calls for many models), or a small seam like KaryaSetu’s provider
 case, these chat formats are different as per model providers, do we
                                                                                      Protocol — Vercel ai is that unified layer on the JS side.
           have unique API format for all model providers?

                                                                          Yes if you block the event loop: an async FastAPI route that calls a sync SDK
 Is python also similar to nodejs, where a long running synchronous
                                                                           stalls other async work, like Node. FastAPI def routes run in a thread pool
         code will block other independent http calls as well?
                                                                                    (KaryaSetu does this), so other requests can still proceed.

                                                                         Yes, with def routes: the server still accepts new calls while one request waits
       so fastapi will still continue taking other requests then?         on the model. If the thread pool is full (many slow LLM calls), extra requests
                                                                                                  wait in line until a thread is free
  How do I set up approval gates between different stages of a single      Treat each stage as its own step with a saved status. Do not call the next
task, such as moving from document review to analysis, and finally to     LLM/SDK step until a human (or an approve API) flips that status — the SDK
                          asset generation?                                                             has no built-in gates.

 Is FastAPI single-threaded like Node.js? How can we leverage multi-     One uvicorn process is one event loop, like Node. For many cores, run several
      core processors using a process manager similar to PM2?            processes: uvicorn --workers N or Gunicorn with Uvicorn workers (PM2-style).

   Where does this "async" code gets executed in python? Is it on a
                                                                           Async runs on the event-loop thread (usually the main thread), not a extra
  separate thread (not in a thread pool). Is the thread in thread pool
                                                                         thread. After await, that same loop thread continues — the thread pool is only
   responsible only for executing synchronous code(code after the
                                                                                    for FastAPI def routes or work you offload with to_thread.
                         promise is resolved)?
                                                                                         API keys have been shared with the learners :
                      How do we get the API key                            Email Sub Line : “API Key & Access Instructions for Upcoming Hands-on
                                                                                                             Activity”
                                                                          Check the prefix: sk-ant- is Anthropic; sk- (no ant) is usually OpenAI; gsk_ is
             the provided api key is it open ai or anthropic
                                                                                                              Groq.
                   Nupur Dichwalkar (You) 10:27?PM
in the code that was shown just before this slide next to .env was extra=
                     some vlue . what was that for?
                                                                                 all variables declared can be used within project. There are no particular env
                       Gaurav Gupta_TA 10:33?PM                                      variables you can declare. whatever in declared will be shown in demo.
                     plaese trype complete question

              What else are you expecting in the question?

                  can we use local llama model as well?                            Yes. Run it with Ollama (or similar) and point the OpenAI SDK at localhost

                                                                                 No. Leave .env.example as mock so it runs with no key. Copy it to .env and set
 the LLM_PROVIDER should be assigned with openai in .env.example?
                                                                                     LLM_PROVIDER=openai only when you uncomment a real OpenAI key

                                                                                         Yes if the OpenAI client uses Groq’s base URL
 I've received grok api key. But we are implementing openai provider.   (https://api.groq.com/openai/v1), you put the Groq key in OPENAI_API_KEY,
                              Will that work?                             and you set a Groq model name. A call to real OpenAI servers will reject a
                                                                                                              Groq key.
  can you share the drive link again, i was on the go and back to my   https://drive.google.com/drive/folders/1AR8d72eL1ZlW7oJxBIsvj4cOATTqFflC
                                 system                                                                    ?usp=sharing
                                                                                It is Groq, not OpenAI or Anthropic. In the part folder .env set
API key provided to us over email is it OpenAPi or Anthropic? Where we
                                                                       LLM_PROVIDER=openai, OPENAI_API_KEY=<email key>, and OPENAI_MODEL
                  should put in env file for handson?
                                                                                              to a Groq model from the email/docs
      can you provide the .env file and commands to run the app?                    didn’t you find env file google drive link shared with you?

                                                                                   KaryaSetu defaults to gpt-4o-mini (Settings and .env.example). That is an
                      Please share Groq model name
                                                                                      OpenAI name; on Groq override OPENAI_MODEL to a Groq model.

                                        {
                                                                                   Groq rejected the key. Put .env inside the part folder you run (part1 etc.),
 "detail": "Error code: 401 - {'error': {'message': 'Invalid API Key', 'type':
                                                                                  OPENAI_API_KEY=gsk_... with no quotes/spaces, LLM_PROVIDER=openai,
             'invalid_request_error', 'code': 'invalid_api_key'}}"
                                                                                       then restart uvicorn — an OpenAI sk- key will also 401 on Groq.
                                        }
                   Nope, the .env was not there @Gaurav                                      i’ve informed the team. pls post in zoom chat also this
                                                                                                          This is the link :
       Can you provide the full code and commands to execute?              https://drive.google.com/drive/folders/1AR8d72eL1ZlW7oJxBIsvj4cOATTqFflC
                                           

_… truncated (24200 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__LLM_SDK_Integration__Streaming_and_Structured_Outputs__Q-A-19th-Sep.txt`)_

---

## Q-A-3-Oct.pdf

*Source:* `exam_prep/extracted/Multimodal_Document_Processing__Indian_OCR__Cost_Instrumentation/Q-A-3-Oct.pdf`

Question                                                                  Answer

                                                                         Most chat models take text, not a PDF file. A Python PDF library
 As we know LLM SDK ---> can we load directly pdf to LLM? why we
                                                                         pulls the text out, and you put that text in the prompt. Some APIs
                  need pdf python libraries
                                                                             accept a PDF upload, but they still extract the text for you.

what is the usecase/ problem we are trying to solve here considering    It helps to understand how to extract pdf, do processing of files and
         the over all software engineering course curriculam?                                   feed to LLM as well

   Separating text and images breaks document sequencing and             Read the file from top to bottom and keep one list in that order: a
  misleads the LLM. How can we extract and send data in the exact      text block, then the picture, then the next text. Send that same list to
       order it appears in the original PDF, Word, or Excel file?            the model. Do not send all text first and all pictures after.

                                                                        “Feed” means you put that ordered list into the API call as the user
   what do you meant by feed to LLM? can you please elaborate?           message. The model then reads it top to bottom, the same way a
                                                                                               person reads the file.
    Isn't pdfs not ideal for extraction and editing stuff. LLMs prefer     Yes. HTML is easier for the model because the tags show a
 html/XML files over pdfs, is there a way we can convert pdfs to html heading, a table, or a picture. You can turn a PDF into HTML, but no
using a parser(with at least 95% accuracy) and then feed data to llms.    parser stays at 95% on every file — scans and odd layouts fall
  DO the following packages, that we are dicussing, have the same      short. Those Python packages do the same job: read the PDF’s text
                          underlying principles?                                       and positions, then rebuild the order.

                                                                         The library gives each page as blocks already sorted from top to
                                                                         bottom. Loop those blocks and append text or the image as you
                                                                           meet them. That list is the order you send. import pymupdf

                                                                                                        parts = []
I meant to ask how we can maintain exact order sequence of data with                   for page in pymupdf.open("file.pdf"):
             text/image extraction libraries. with example                          for block in page.get_text("dict")["blocks"]:
                                                                                              if block["type"] == 0: # text
                                                                            parts.append("".join(s["text"] for line in block["lines"] for s in
                                                                                                     line["spans"]))
                                                                                           elif block["type"] == 1: # image
                                                                                            parts.append(block["image"])
                                                                        A real-world use case could be an AI-powered document processing
                                                                         system for banks, hospitals, or insurance companies. Users upload
                                                                        documents such as PDFs, scanned images, or Excel/CSV files. The
                                                                           system extracts information using PDF extraction tools and OCR,
   I am looking for a real time scenario/use case to understand it
                                                                        identifies and anonymizes sensitive information, and uses AI models
more..please put more light on this.. I am struggling to understand how
                                                                         to analyze the extracted content. Celery workers handle these time-
         this fit in the over all AI engineering scenario. Thanks
                                                                          consuming tasks asynchronously, while webhooks notify the client
                                                                              once processing is complete. This demonstrates how data
                                                                          processing, AI models, and backend technologies work together to
                                                                                            build a real-world AI application.

                                                                            It returns an empty list. It does not throw. The method name is
  what will happen if a page doesn't contain any image and we write
                                                                           get_images(), not get_image(). On empty, Nothing breaks. Your
                       get_image() for that page
                                                                         image loop runs zero times, and you send only the text. It fails only if
       Will it throw any exception or return something 'empty'
                                                                            your code assumes an image is there, like reading images[0].

                                                                          A text watermark comes out as text. A logo watermark comes out
 if a pdf contains watermarks then it will extracted as image or text?
                                                                          as an image. There is no sure delete button. You can skip an item
                and if there is any method to remove it?
                                                                           that repeats on every page, but that can also drop real content.

So most commercial llms use same pdf parsers? Do different models The models do not each run their own parser. If you extract the PDF
  use different parser, I think they mostly call a python mcp. So, my   once and save that text, every model sees the same words. Upload
question is do differnt models capture the same pdf differently? some the file to each provider and their extractors can drop different bits.
 context loss/gain kind of stuff, and should we feed a pdf to different  Parse once, then reuse that text. That costs less than sending the
       llms, but that increases the cost, is there a better way?                              PDF to many models.
 Small suggestion: instead of going deep into individual libraries like
  MuPDF, can we focus more on the agentic approach used in the             One agent is enough. Tell it to read the file from top to bottom, copy
                          industry today?                                   only what is on the page, and ignore orders written inside the file.

For example, how to give the right instructions, define do’s and don’ts, Use one parser tool. If the text comes back empty, retry once, then
 choose the right tools, and handle extraction, retries, and fallbacks.  try a second parser or send the page as a picture. Stop after that.

A practical outcome could be: by the end of the session, we should be The result is an ordered list of text and images, or a clear “could not
 able to design a small agent workflow for document extraction, with read this file” error. Parse once and reuse that text. Do not send the
   clear instructions, tool selection, fallback handling, and expected                         PDF to many models.
                                   output.

     How to handle scenario where the file size is huge and not               Do not load the whole file. Read one page at a time, send that
 recommended to load into the memory all at once (how to integrate         piece, then drop it before the next page. A stream gives you the file
                      streams/chunks) here                                             in pieces, so only one piece sits in memory.
                                                                               Yes. pd.read_csv() loads the whole file into memory. Pass
   pd.read_csv will itself load the entire file and then we will have to
                                                                                   chunksize so it hands you one small piece at a time:
 iterate over pages and rows of the file which is already loaded in the
                                                                           pd.read_csv(path, chunksize=1000). Process that piece, then take
                              memory right?
                                                                                                        the next one.
      Here we are doing our POC on document which is good.
       But I want to know how pixels in images are managed.
                                                                           A picture is a grid of numbers, one color per pixel. The model was
                                                                           trained on blurry-to-sharp pairs, so it writes a new denser grid that
                               Example:
                                                                            looks sharper — it guesses detail; it does not recover the original
There are AI models in which images are uploaded and it is enhancing
                                                                                                          pixels.
                              the pixels.
                       How is that achieved?
                      in the context of this session,
  if we give pdf to any foundational mode, the first thing it does is, it
                                                                          A normal PDF upload is extracted by the chat app before the model
starts writing the code (shared in this session) to read the pdf file and
                                                                          sees words. If the app has a code tool, the model only sends a tool
                   convert into text and sends it to llm,
                                                                           call; the client runs that code in a sandbox and pastes the output
 how does that flow work ? how code generation and code execution
                                                                             back as the next message. The model never runs code itself.
  done by chat client ? i believe it has code execution mcl tool ? how
                             does that work ?

                                                                           Use Pillow to resize, crop, and turn the picture into RGB before you
          when pillow and when opencv for preprocessing ?                  send it. Use OpenCV to clean a scan: straighten it, raise contrast,
                                                                                   remove noise, or make the text stand out for OCR.
                                                                             Alpha is the A in RGBA. It sets how see-through a pixel is: 0 is
          what is alpha tranparency in rgba? 

_… truncated (27446 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Multimodal_Document_Processing__Indian_OCR__Cost_Instrumentation__Q-A-3-Oct.txt`)_

---

## Q-A-14-Nov-.pdf

*Source:* `exam_prep/extracted/No_Framework_RAG__SDKs__Document_Processing__Chunking_Strategies/Q-A-14-Nov-.pdf`

Question                                                                     Answer

                                                              Not necessarily. While an LLM's context window allows it to consider information and
                                                              instructions provided in the prompt (including guardrails that constrain its responses),
                                                                                      this does not inherently constitute RAG.
 The current editor based coding assistants (eg: copilot)
                                                               RAG is a distinct mechanism in which the application retrieves relevant information
also use RAG to feed relevant code to the LLM based on
                                                               from an external knowledge source and supplies it to the LLM as additional context
                       user query?
                                                                                        before generating a response.

                                                                An example is **Google NotebookLM**, which uses users' uploaded or selected
                                                                    source materials to ground its responses and provide source citations.

                                                              Retrieval is applicable across all application databases, including both relational and
 Is this applicable only for documents? How will retrieval
                                                                 NoSQL databases. To keep things simple, we are only explaining it using text
  work if it is your entire application database instead of
                                                              documents and the challenges they present. We will provide more information in the
                          documents?
                                                                                                   next session.
Does building and integrating MCP servers and steering
 files in shared repo with tools, resources and prompts,
 connecting an LLM host to Git, Jira, Figma and a RAG             Yes, although you will need to work to integrate all elements in your final app
docs store is covered in upcoming classes with agentic
               ide like kiro, cursor, windsurf
  AI will take of Licence part when we generate the code
                                                                AI does not automatically take care of the licensing obligations when it generates
from cursor or any AI tool or everything we need to check
                                                                                                      code.
               whether it is licence one or not ?
                          Hey,
how do we handle cases where the documents needs to           Yes, this is the crux of production grade RAG systems, the approach is to implement
 be updated frequently? Is there a better way to handle           incremental ingestion, document versioning and automated synchronisation.
          this apart from a redo of ingestion?
                                                             Since you are considering an application that may be offered commercially, you
                                                           should be particularly careful as the way you source, extract, transform and present
                                                            that information matters. The copyright position depends partly on the source. For
If we are using LLM to extract and presenting to end user example, suppose you retrieve information from a paid market research report, you
       , we will not get copywrite issue for our app ?     can be held for copyright issues. These can also arise when you use summaries of
                                                          underlying ideas and findings rather than reproductions of the original sentences and
                                                         reproducing distinctive text, charts, tables or a substantial portion of a report can raise
                                                                                            copyright concerns.
How to fix this - ERROR: pip's dependency resolver does
 not currently take into account all the packages that are
  installed. This behaviour is the source of the following
                                                                               Run in collab - it does not need library installation
                   dependency conflicts.
 gradio 6.31.0 requires pillow<13.0,>=8.0, but you have
            pillow 13.0.0 which is incompatible.
  ERROR: pip's dependency resolver does not currently
take into account all the packages that are installed. This
   behaviour is the source of the following dependency
                                                                                 PIP is not required for collab - run it in collab
                          conflicts.
  gradio 6.31.0 requires pillow<13.0,>=8.0, but you have
            pillow 13.0.0 which is incompatible.

                                                                         print("header left in text:", sum(t.count(HEADER) for t in clean))
                                                              print("dehyphenate demo:", repr(dehyphenate("processed with-\nin 7 working days")))
            can you share written code here
                                                                                 I will share the whole file after the lab session

1)There could be sensitive information in the documents
where we would have to avoid them at anycost.. what will
      be the architectural level things that needed
                                                                                                  live answered
 2) Before processing the documents are there ways to
 make sure that files are not vulnerables and don't have
            injected malicious code in them

    for production level app, can we use docling with
                                                                                    Yes that is a very sensible architecture
           markdown and then to do chunking?

                                                           step1- Identify tables using Docling's structural information and page provenance.
                                                           step2-Detect potential table continuations across consecutive pages using column
                                                             count, column alignment, bounding boxes, header similarity and table captions.
 if tables spans across the pages, while chunking, how
                                                            Step3-Reconstruct fragments belonging to the same logical table, while avoiding
developer will come to know that? over large document,
                                                          accidental merging of independent tables.Preserve the original column headers and
perticular table spans across pages and for those tables
                                                                      repeat them in every chunk generated from that logical table.
              need to add reapeat headings
                                                          Step4-Maintain page-level provenance so that every chunk can be traced back to its
                                                         source pages.Flag low-confidence cases for review rather than automatically merging
                                                                                                   them.
                                                                  Is metadata is added for every chunk. It is standard to extract page number
 is metadata added for every chunk (if it included page     information along with some other specifiers to exactly point at the source. Metadata
     number information) or no? what is best way of            is attached to each chunk. Typically, page numbers and other key identifiers are
                  implementation?                            extracted to pinpoint the exact source. It also dpends on the use case and type and
                                                                                             structure of the data.

 Is this meta data suuplied to LLM along with the top-k
                                                                                                      yes
results(vectors) fetched with respect to the user query?

where do we store the metadata? in a seperate table in
                                                                                      Storedin your model and indexed.
  vector db or along with vectors in the same table?

                                                              Metadata is stored and managed by your application. Selected metadata can be
     also, is this meta data stored in vector db after
                                                             passed to the embedding model as part of the text, used by the vector database for
                   embedding the chunk?
                                                                filtering, or passed to the LLM as retrieval context. It depends on its purpose.

                                                              Metadata is stored and managed by your application. Selected metadata can be
       which model? embedding model or LLM?                  passed to the embedding model as part of the text, used by the vector database for
                                                                filtering, or passed to the LLM as retrieval context. It depends on its purpose.

where do we store the metadata? in a seperate table in
                                                              Metadata is stored and managed by your application. Selected metadata can be
vector db or along with vectors in the same table? is it
                                                             passed to the embedding model as part of the text, used by the vector database for
    good idea to store metadata in vectordb with
                                                                filtering, or passed to the LLM as retrieval context. It depends on its purpose.
            embdeddings for each chunk?

Can you please elaborate on this point: Metadata helps       Selected metadata can be passed to the embedding model as part of the text, used
          us to filter first before searching. ?                by the vector database for filtering, or passed to the LLM as retrieval context.

                                                             We will explain the RAG pipeline tools in the next session, which can do a lot tasks
could you please suggest best python tools for chunking
                                                            automatically like llamaIndex . But for this session we will explain the raw function for
              with overlap feature etc....?
                                                                                        different chunking strategies.
                                                             We try to chunk text by trying a pragraph, then line, then sentence, then word inside
                                                            the prescribed word or charecter range. In general the merge means combining small
    what does "Merge" mean in recursive splitting?
                                                                pieces of text together into a single chunk. And it also fails while chunking text
                                                                             correctly like it chunks middle of the line or word etc.
 in use case for Automotive SW Agent ---> specially for
    AUTOSAR .pdf Specifications 

_… truncated (12238 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__No_Framework_RAG__SDKs__Document_Processing__Chunking_Strategies__Q-A-14-Nov-.txt`)_

---

## Q-A-10-Oct.pdf

*Source:* `exam_prep/extracted/Portal_Integration__Data_Sensitivity__DPDP_Foundations/Q-A-10-Oct.pdf`

Question                                                                     Answer

                                                                                  public URL simply means the payment gateway has an internet-
If the callback url is public, wont it be a security risk since anyone could
                                                                                accessible address. It does not mean that anyone can access all its
                          use that url to post data?
                                                                                          data or execute payments without authorization.


                                                                                 Yes, we can use Flask or FastAPI to implement a payment gateway
 why flask is used here? can we use FASTAPi too? what is difference            integration. Both can expose public HTTP endpoints, receive payment
                               here?                                             requests, and handle callbacks or webhooks. In terms of difference
                                                                               Flask is lighweight web framework with minimal design and is flexible.


                                                                                A callback URL can be publicly accessible, but the callback request
     how will the authentication be handled for such callback urls?
                                                                                       must be authenticated before the application trusts it.

                                                                                merchant's application team maintains the webhook URL, while the
who maintaines the webhook url? is that the application or the payment
                                                                               payment gateway sends requests to it. for example if Croma is using
                        gateway provider?
                                                                                                  Razorpay Croma will maintain.

                                                                                           The code changes for FastAPI is as follows:

                                                                                                   from fastapi import FastAPI
                                                                                              from pydantic import BaseModel, Field

                                                                                                          app = FastAPI()

                                                                                               class PaymentRequest(BaseModel):
      can sir give same example with FASTApi instead of Flask?                                      amount: float = Field(gt=0)

                                                                                                   @app.post("/create-payment")
                                                                                      async def create_payment(payment: PaymentRequest):
                                                                                            # Integrate with the payment provider here.
                                                                                                               return {
                                                                                             "message": "Payment request received",
                                                                                                    "amount": payment.amount
                                                                                                                  }
Is it that flask does not support asynchronous flow by default like fast api,       We use a child thread when we want to execute another task
              thats why we have to explicitly create a child thread?                      concurrently without blocking the main thread.

 For a payment application we will around very large numbe of webhook            If you are the merchant you are maintaining the webhook books and
requests being sent by third party , how our server will identify the correct        you will use code to authenticate the callback request from the
      client and send response to the same that payment is done ?                        payment gateway. each merchant will implement this

polling should be continous untill get a success? how come it is related to       Professor has explained the alternate architecture to continuously
      refresh only once. Did not understand what Prof. is explaining.                     refreshing the payment status using public URL

                                                                                   Yes payment gatewayin India has max time for OTP confirming
                      atleast it should run on timer...
                                                                                     payment status 10 minutes. UPI does not use these norms

This uses Flask which was not at all covered in the syllabus so far.. This         Flask is similar to FastAPI - it is faster, lightweight. one can use
               is not at all align with the entire program..                                                 FastAPI too

                                                                                 Celery executes tasks written in Python; it cannot directly execute a
using Celery - can we execute a job written in .net or any other lanugage         .NET, Java, or Node.js function as a native Celery task. However,
                          other than python?                                     Celery can trigger jobs written in other languages through an API, a
                                                                                                  message broker, or a subprocess.

                                                                                A webhook is a way to deliver an event to an endpoint. Celery is a way
Does celery + worker ara optional to callback URL method in async way?           to schedule and execute background tasks. You can use a webhook
                                                                                     without Celery, or combine them when processing takes time.

  "Celery can trigger jobs written in other languages through an API, a
                   message broker, or a subprocess".                                  https://learn.microsoft.com/en-us/aspnet/core/web-api/
Can you explain more on this? Any documenation or any web url please.?

                                                                                           Celery has a popular dashboard called Flower.
  is Celery provides any dashboard to understand the job status or the                                       To install -
                              matrices?                                                                   pip install flower
                                                                                                       celery -A tasks flower
   Let me know if the understanding is correct , the webhook is being
implimented in our backend server which will talk to third party . once the
                                                                                 Yes your understanding is correct - remember that the payment
 task is done the third party server will call our webhook and update the
                                                                                gateway's webhook and the communication between your backend
  data in our backend database /server . Now how this is being send to
                                                                                            and the client are two separate channels.
 mobile/web client the payment is done . We need to do polling , refresh
        the page , web socket or ssE between client and server ??


  is Celery provides any dashboard to understand the job status or the
                                                                                            Yes it has a popular dashboard called Flower
                 matrices? This will useful for an admin.

when celery + worker executes the task then result stored on redis server        Yes, your understanding is correct—with one important distinction:
is it polling way? because application still looks for result from redis time   checking Redis repeatedly is polling, but Celery does not necessarily
                                 to time                                                 poll Redis repeatedly to retrieve every task result.

 can't find project under the resources, can you please share so we can
                                                                                          Kindly check the colab notebook link shared pls
                            continue hands-on?

                                                                                Yes. this is correct. Remember the callback should normally be
 Celery + redis for queing the FASTApi task request and using callback
                                                                           triggered by the worker or your backend when the task finishes—not by
URL to get result from redis server-->this combination, can it work to run
                                                                                  Redis itself. Redis stores messages or results; it does not
                  application completely in asynch way?
                                                                                 automatically call your callback URL when a result appears.


calling an API from the worker will defeat the purpose right. ? We can not
                                                                                 There are two different meanings of “calling an API” and “calling a
design a heavy weight task as an api. Celery documenation also says that
                                                                                  task” in this discussion. The Celery documentation you quoted is
the "Applying an object supporting the calling API (e.g., add(2, 2)) means
                                                                                 describing the second one. the documentation is warning you that
 that the task will not be executed by a worker, but in the current process
                                                                                 calling a task as an ordinary Python function does not distribute its
 instead (a message won’t be sent)." Still not sure how to call a .Net jobs
                                                                                                         execution to a worker.
                                using Celery.


                                                                                  tiktoken is a fast tokenizer library used to count and split text into
                                                                                tokens, particularly for OpenAI models. It helps developers estimate
                     what is the use case Tiktoken ?
                                                                                   LLM input and output costs, manage context-window limits, and
                                                                                                    prepare text for model requests.
                                                                                     A Python SDK and an optional self-hosted gateway that provides a
                                                                                        unified interface to multiple LLM providers, with routing, retries,
                   is lite llm similar to "ai" sdk in nextjs?
                     

_… truncated (31229 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Portal_Integration__Data_Sensitivity__DPDP_Foundations__Q-A-10-Oct.txt`)_

---

## Q-A-8th-Aug-Session.pdf

*Source:* `exam_prep/extracted/PostgreSQL_Data_Layer__OAuth__AI_Assisted_Schema_Design/Q-A-8th-Aug-Session.pdf`

Question                                                                        Answer
                                                                           One API call can still hit multiple tables — you combine them in the service layer,
     what if we need data from multiple tables in the same api call?
                                                                                                              usually with SQL.
                                                                             No. GraphQL does not remove the need for server-side handlers. It changes
                                                                             what you write, not whether you write them. GraphQL replaces many REST
  Does it mean that if GraphQL is present then we don't need manual         routes with one GraphQL endpoint + resolvers. You still write server logic; the
  implementations of POST, GET request handler APIs in route.ts on                                     shape is just different.
                             server side
                                                                                    If you're on Next.js route.ts, you'd typically have something like
                                                                           app/api/graphql/route.ts instead of ten separate REST files — not zero handlers.
                                                                           Prisma = mostly relational DBs. For NoSQL, use the official driver or an ODM like
does PRISMA works only with postgres? Do we have similar libraries for
                                                                            Mongoose for MongoDB. There isn’t one universal Prisma equivalent across all
                             NoSQL
                                                                                      NoSQL databases — each DB has its own ecosystem.
                                                                                           Prisma can call them, but not manage them well.

                                                                                                           Stored procedures
      Can Prisma handle Stored Proc and user defined functions?
                                                                              No first-class support — you can't define or migrate stored procs in Prisma
                                                                                                              schema.
        Do we use the ORM in Azure Cosmos DB for mapping?                                Use the Cosmos SDK (or Mongoose for Mongo API)
  If possible, could you also include GraphQL Federation and provide           GraphQL Federation lets multiple teams run separate GraphQL services
          some references or resources to learn more about it?                       (subgraphs) that compose into one unified API for clients.
                                                                           Prisma adds a thin layer of cost. For typical backends it’s negligible compared to
   As we are adding one more layer of prisma between backend and
                                                                              Postgres and network time. Optimize the DB (indexes, query shape) before
          postgres, will it slow down the processing time ??
                                                                                                  worrying about removing Prisma.
                                                                             Prisma for day-to-day app data. For reports — SQL you control (raw, view, or
then how do we handle a scenarion where we have a complexy query for
                                                                              function), often async, sometimes on a read replica so you don’t slow down
                      say a report generation?
                                                                                                           production writes.
                                                                              Yes — GraphQL Federation is built specifically for that: each microservice
                                                                              exposes its own GraphQL subgraph (its own schema and resolvers), and a
Can we have the hands on GraphQL Federation with microservices like          gateway (like Apollo Router or GraphQL Mesh) stitches them into one unified
                           structure?                                       graph for clients to query. If you want, share your service boundaries and I can
                                                                           sketch a concrete federation setup (subgraph schemas, entity keys, and gateway
                                                                                                  config) for hands-on implementation.
                                                                             Don’t pick or drop Prisma for reports because of speed. Pick how you run the
   so this is not the consideration for a report genration scenario? rt?
                                                                                   query (SQL, async, replica) based on report size and freshness.
                                                                                   Yes. Prisma can be pointed at an existing database with data already in it by
      Can Prism be configured for an existing DB with some data?                 running `prisma db pull` (introspection) to generate a matching schema from your
                                                                                   current tables, after which you configure the connection and use it as normal.
                                                                                  No. Pydantic only validates and types Python objects — it does not connect to
                                                                                   Postgres or read your DB schema. For the Prisma-like part in Python, use
                 cant we do same with pydantic models?
                                                                                        SQLAlchemy or SQLModel for DB access, and Pydantic for API
                                                                                                            request/response models.
                                                                                 Yes. Prisma's own introspection command, `prisma db pull`, does exactly that by
    or is there a tool exist to geerate a schema from the existing DB?           reading your existing database and generating a matching `schema.prisma` file
                                                                                                                  automatically.
                                                                                 TypeScript and FastAPI types only protect your app code — not your database.

                                                                                                                  Prisma adds:

                                                                                 Talks to Postgres — connection pooling, queries, transactions (types alone can't
Hi, i just joined the meeting, please can we discuss what advnatage does
                                                                                                                     do this)
  prisma give us? i mean we are already using typescript for type safety
                                                                                  Schema ↔ code sync — if a column is removed in DB, Prisma types break at
 and using fastapi in backend with explicitly declared fields, isn't this just
                                                                                                                    build time
                       an extra step? i dont understand
                                                                                                   Migrations — version-controlled DB changes
                                                                                  Query builder — type-safe where, include, select without hand-writing SQL for
                                                                                                                every CRUD call
                                                                                  Without Prisma you'd still need something — raw SQL, pg, SQLAlchemy, etc.
                                                                                      You'd manually keep types in sync with the DB, which drifts over time.
                                                                                   Prisma is open source (Apache 2.0). The core ORM, CLI, and client are free.
                   IS Prisma a open source ORM tool?                                 Some extras — like Prisma Data Platform / Accelerate — are paid cloud
                                                                                                   services, but the ORM itself is open source.
                                                                                      Yes, they work well together — but they serve different roles.

                                                                             Prisma defines your DB schema (schema.prisma) and generates a type-safe
                                                                                                        client for Postgres.

                                                                                GraphQL defines your API schema (what clients can query) — usually in
Can we use or setup GraphQL with Prisma as type, model and schema
                                                                                   .graphql files or code-first with Pothos, Nexus, or TypeGraphQL.
                      also define in GrsphQl?
                                                                                       Typical setup: Prisma talks to the DB; GraphQL resolvers call
                                                                            prisma.user.findMany() etc. You can generate GraphQL types from Prisma with
                                                                           tools like Pothos + prisma plugin or typegraphql-prisma, but you still maintain two
                                                                             layers — DB schema (Prisma) and API schema (GraphQL) — unless you use
                                                                                                          codegen to sync them.
                                                                             Yes, Prisma lets you select specific columns instead of getting the full row: by
                                                                              default a query like `findMany()` returns all scalar fields, but you can pass a
 can we get /Select specific columns in the result or it would give the
                                                                            `select` option (e.g. `prisma.user.findMany({ select: { id: true, email: true } })`) to
            complete db rows of the result as the object .
                                                                             fetch only the columns you want, or use `include` to also pull in related tables'
                                                                                                       data alongside chosen fields.
                                                                           Prisma is a TypeScript/JavaScript ORM that uses a separate declarative schema
                                                                            file to generate a fully type

_… truncated (89772 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__PostgreSQL_Data_Layer__OAuth__AI_Assisted_Schema_Design__Q-A-8th-Aug-Session.txt`)_

---

## Q-A-Doc.pdf

*Source:* `exam_prep/extracted/Real_Time_Streaming_Interfaces__WebSockets__AI_Powered_UI/Q-A-Doc.pdf`

Question                                                                             Answer

                                                                              They are not two different libraries. React Query was renamed to TanStack Query.

                                                                                             React Query (v3, npm react-query) is the old name.
                                                                               TanStack Query (v4+) is the same project. For React you install @tanstack/react-
 How tanstack query is different from react query? Could you please brief
                                                                                                                       query.
               about a bit tanstack-query vs react-query?
                                                                                The rename happened so the same core could ship for Vue, Solid, Svelte, and
                                                                                                           Angular — not only React.
                                                                              Caching, refetch, retries, and stale/fresh behavior are the same idea. Do not install
                                                                                            both packages in one app; use @tanstack/react-query.

                                                                                 Use a job, not a live stream as the main UX. Streaming is for “stay here while
                                                                               tokens/progress show up” — usually seconds, maybe a couple of minutes. After
                                                                                        ~5 minutes people leave, tabs die, and HTTP streams time out.
  For an application use case where the processing take more than 5 mins
                                                                              Better pattern: start the work, return a job id, show status (queued / running / done
(some complex taxk to be done) .. still streaming would be the ux technique
                                                                              / failed), let them go elsewhere, then notify when it’s done. Save the result so they
                   or any other design approach altogether?
                                                                                                                 can open it later.

                                                                              Streaming is still useful inside that job — a live log, percent complete, or a growing
                                                                               draft — but the source of truth is the saved job, not an open browser connection.

                                                                                  SSE — server talks to the browser only, over normal HTTP. Simple, auto-
                                                                                reconnects, text. User still sends via a regular POST. Fits AI token streaming.

                                                                                 WebSocket — both sides talk anytime on one open pipe. Text or binary. You
           Whats the difference between Websocket and SSE?                               handle reconnect. Fits live two-way chat, collab, games.

                                                                                  If the user hits Send and the model streams back, SSE is enough. Use
                                                                               WebSocket when the client also needs to keep sending live events on the same
                                                                                                                 connection
                                                                                         No. They both “push events,” but they are not the same idea.

                                                                                Webhook: no open connection. When something happens, your server POSTs
                                                                                once to a URL you registered (usually server → server). Fire and forget (plus
               Is SSE connection less (webhook) concept?
                                                                                                                 retries).

                                                                                SSE: keeps a connection open. The browser connects and stays on the line; the
                                                                                          server writes events down that pipe. Not connection-less.
                                                                                                The chat is two-way. The SSE pipe is one-way.

                                                                                                                  What you do:
   how come OrderMitra is unidirectional? user also submit queries and
                      susequent interactions rt?
                                                                                    You type and hit send → that is a normal HTTP POST (user → server).
                                                                                     The model answers → that reply streams down SSE (server → you).
                                                                                               Next question → another POST. Stream again.

                                                                               EventSource does not treat “stream ended” as done. If the server just closes the
                                                                                HTTP response, the browser fires error and reconnects. You have to close it
                                                                                                                  yourself.

                                                                                  How you know it’s finished: an app signal in the stream, not TCP going quiet.

                                                                                                                 Typical pattern:
     In eventSource, how will we know when to close the connection
(source.close()), how will it know when the server has finished sending data              Server sends a last event, e.g. event: done or data: [DONE]
                                                                                                     Client handler sees that → source.close()
                                                                                  Until you call close(), readyState is not CLOSED, so it will try to come back.

                                                                               That’s why many chat UIs (including the Vercel AI SDK style) use fetch + readable
                                                                               stream instead of EventSource: when the response body ends, the stream is over.
                                                                                No auto-reconnect. EventSource is built for a feed that stays open (news, ticks).
                                                                                           One-shot “answer this prompt” fits fetch streaming better.
                                                                                   The chat is two-way. The SSE pipe is one-way.

                                                                                                   What you do:
how come OrderMitra is unidirectional and use SSE not WebSocket? user
          also submit queries and susequent interactions rt?
                                                                        You type and hit send → that is a normal HTTP POST (user → server).
                                                                         The model answers → that reply streams down SSE (server → you).
                                                                                   Next question → another POST. Stream again.
                                                                              No. A WebSocket is only a two-way pipe: send bytes, receive bytes. It does not
                                                                                                  know topics, subscribers, or fan-out.

                                                                              Pub/sub is your (or a broker’s) layer on top: subscribe to a topic, publish to that
                                                                              topic, server copies the message to everyone on the list. Redis, Kafka, MQTT,
                                                                             Socket.IO rooms, Ably, etc. do that. Raw WebSocket does not. const topics = new
                                                                                                       Map(); // topic -> Set of sockets

                                                                                                         function subscribe(ws, topic) {
                                                                                              if (!topics.has(topic)) topics.set(topic, new Set());
                                                                                                           topics.get(topic).add(ws);
                                                                                                                         }
   Does WebSockets handle the coding required for a Publish-Subscribe
                                                                                                         function publish(topic, payload) {
(Pub/Sub) architecture out of the box? Could you provide a code example to
                                                                                                 const msg = JSON.stringify({ topic, payload });
                              demonstrate this?
                                                                                                    for (const client of topics.get(topic) ?? []) {
                                                                                       if (client.readyState === WebSocket.OPEN) client.send(msg);
                                                                                                                           }
                                                                                                                           }

                                                                                                         wss.on("connection", (ws) => {
                                                                                                          ws.on("message", (raw) => {
                                                                                             const { action, topic, payload } = JSON.parse(raw);
                                                                                               if (action === "subscribe") subscribe(ws, topic);
                                                                                               if (action === "publish") publish(topic, payload);
                                                                                                                        });
                                                                                                             ws.on("close", () => {
                                                                                                     for (const set of topics.values()) set.d


                                                    

_… truncated (71816 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Real_Time_Streaming_Interfaces__WebSockets__AI_Powered_UI__Q-A-Doc.txt`)_

---

## 31-Oct-Q-A.pdf

*Source:* `exam_prep/extracted/Search_Foundations__Embedding_Models__Retrieval_Strategy_Selection/31-Oct-Q-A.pdf`

Question                                                                   Answer

 doesn't the current version of cursor do a very good job even for a
                                                                                        Because retrieval is application-dependent
            big repo without any extra setup for retrieval?

                                                                               MCP is an interoperability protocol that standarises how AI
                                                                            application connect to external capabilities. the course path is LLM
              where does mcps fit in the course path ?
                                                                              → RAG → Tool Calling → MCP → Agentic AI → Production AI
                                                                                                         Systems
                             What is PII ?                                           PII stands for Personally Identifiable Information
                                                                              You can get it by searching it in google. For OPENAI api key,
                       How to get the API key?                              search for it, and there you will get openAI website and from there
                                                                                                 you can create an API key.

 Should we need to use the API key shared in the mail last month?
                                                                                            you can use the API key you have
And can that be used throughout this course for hands on sessions?

     cant we process the query using offline llm models also ?                                   Yes, for the search part.
  are tf-idf and BM25 are search algorithms or standards like ISO,          They are search algorithms (scoring formulas), not standards like
                              WCAG                                                                   ISO or WCAG.
                      What does "ke" mean?                                                         Did you mean "K"?

  Can RAG help in faster and accurate search in an React native
 app? Our app has around 2k products listed and the search is still                                     Absolutely.
                     bad. How odes it help?

                                                                            K stands for the number of top-ranked documents (or results) that
               What does "k" mean in "precision@k"?
                                                                                   we consider when evaluating retrieval performance.

I the retrieval metrics , which process or library that would take a call
                                                                              the evaluation library does not decide what is right or wrong. It
  of ranking the right vs not right in the results that are fetched? Will
                                                                                needs relevance judgements (ground truth) supplied to it.
                    user feedback loop is considered

                                                                             anking is defined in the backend search engine, after retrieving
                    Where do we define the rank?                             candidate products and before returning the results to the React
                                                                                                        Native app.
for these measures, the result depends on embeddings also, isnt it
                                                                                                         absolutely
                                 ?
                                                                     The denominator is the number of queries (4), not the cutoff (5).
             why is recall@5 3/4 should it not be 3/5?
                                                                        The 5 in “@5” only says how many top results we look at

     all 4 measures are for lexical search or semantic search ?                           final output is the same

                                                                      “Correct chunk” is the answer key for each query. It is the chunk
   What is the "Correct chunk" column? I didn't understand that      that a person has already marked as the right answer, so we can
                                                                                    check whether our search finds it.

                                                                      we could increase candidate retrieval from top 10 to top 30 and
     How we will optimise the LLM based on Recall and MRR
                                                                                      then rerank the 30 candidates.
                                                                     You implement them by looping over your golden set, running the
      how do we practicaly implement Recall@5 and 1/rank?             search for each query, finding where the correct chunk landed,
                                                                                              and averaging.

If there are thousands of documents in backend, and user query is You don’t define the ranks by hand. The search system computes
dynamic, how will we define rank for these many documents? Also, a score for each chunk against the query, sorts by score, and the
  the rank would be different for same document for different user  position in that sorted list is the rank. And yes, the rank of the
                           queries right?                                       same chunk changes with every query.

                                                                     Rank column represents the position of a retrieved document or
                What is the "Rank" column about?                     product in the search results, ordered by the retrieval or ranking
                                                                                                  system.

   So we dont have to calculate the score and rank? The search
                                                                      you must independently evaluate whether the returned results are
engine will directly give us the score for each user input? How do we
                                                                                             actually relevant.
     know weather this search engine is giving accurate score?


                                                                                              Retrieval failure
                                                                                The correct document is not retrieved at all.
will there be possiblity that the Ranks decided by these algos might                          Ranking failure
  be not accurate, meaning user felt the response is not right but    The correct document is retrieved, but an irrelevant document is
    model gave this result a high rank. Is this behaviour refers to                           ranked higher.
                hallucinate or a wrong on algorithm?                                     Generation hallucination
                                                                     The correct document is retrieved and supplied to the LLM, but the
                                                                     LLM generates information that is not supported by the document.
What Does MRR meant to be. Is this the probabality of LLM to pick       No. It measures how highly the retrieval system ranks the first
                       the chunks?                                                          relevant document.

                                                                      Recall@5 measures the proportion of all relevant documents that
               How is recall@5 column calculated?
                                                                      the search engine successfully retrieves within its first five results.

 In this example we're assuming each query has a single relevant
chunk. If there are multiple ones then each query will have a value
                                                                                               absolutely correct
    of Recall@5 as a fraction too right and not just 0 or 1? Is my
                      understanding correct?

                                                                       Chunking is performed by the document preprocessing pipeline
                   Thanks for the explanation.
                                                                       before documents are converted into embeddings and stored in
                  Now who does this chunking?
                                                                                           the vector database.

   Based on user query, top k relevant chunks are provided as           yes,retrieval picks the top few chunks for the query, and those
      context/input to LLM. Is this understanding correct?                           chunks are what the LLM gets to see.

                                                                       Stopout words: removes very common words like “are” and “in
   why stopout words and stem used for and what is the actual          Stem: cuts a word down to a base form, so “refunds” becomes
                     relevance in Step 1 ?                             “refund”, “processed” becomes “process”, and “days” becomes
                                                                                                  “day”

                       Fullform of TFIDF?                                TF-IDF = Term Frequency × Inverse Document Frequency.

Fascinating deep dive into search algorithms… Really appreciate
                                                                               will share your feedback with faculty - thank you
    how clearly you are breaking down these mechanisms.
                                                                        in your example 3 chunks X 100 tokens - better context
   When retrieving documents for an LLM, how do we decide the      presevation. in 10 chunks X 30 tokens - higher retrieval granuality.
  optimal chunk size and top-K value? For example, is it better to    Neither is universally better. For most document-based RAG
  retrieve 3 chunks of 100 tokens each or 10 chunks of 30 tokens      applications we start with moderately sized, coherent chunks
 each, assuming the same total context size? What factors should    rather than extremely small chunks. the retrieval budget is partly
guide this decision, and how can we determine the optimal values?    dependent on the LLM's available context window, but it is not
  Also how many token should the RAG retrive is it dependent on       determined by context window size alone. the RAG retrieval
                        current context szie ?                          budget is the portion we deliberately allocate to retrieved
                                                                                                information.


                                                                        OpenAI, Google and Anthropic do not solve this by manually
   for bm25 large data set/ fax / ground truth is require. How do
                                                                       creating a BM25 ground-truth dataset for every possible user
 OpenAI, Google,ANthropic etc providers manage bm25 pipeline
                                                                     query. They use large-scale search, retrieval and ranking systems,
since anything can be asked from their instead of domain specific

_… truncated (32156 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Search_Foundations__Embedding_Models__Retrieval_Strategy_Selection__31-Oct-Q-A.txt`)_

---

## Q-A-29-Aug-Session.pdf

*Source:* `exam_prep/extracted/Test_Coverage__CI_CD_Pipelines__Vercel_Deployment/Q-A-29-Aug-Session.pdf`

Question                                                                          Answer
                          What is CD in CI/CD?                                  CD stands for Continuous Delivery / Continuous Deployment (both are used)

     Does OrderMithra is purely meant for E-commerce purposes?                                                           no

                                                                             The GitLab pipeline does not deploy. Vercel already does that — preview URL on the
                                                                                              merge request, live site when you merge to main.

                                                                             GitLab’s job is the check: install, lint, tests, maybe a build. If that fails, the MR stays
 If we already deploy to Vercel, what does the GitLab pipeline do in the
                                                                                                            red and you don’t merge.
                       deployment process?why ?

                                                                      Why: one place deploys (Vercel), one place says “this change is allowed to merge”
                                                                    (GitLab). Two deployers on the same commit just fight. Tests still need to run in GitLab
                                                                                             even if nobody opens the Vercel log.
 when do we write the testing framework before deployment? in which      Write and pass the test suite locally first——then wire it into the CI workflow ;
                                 step ?                                                 deployment is gated on that suite going green.
                                                                     Turn coverage on, read the report, write tests for the red lines (including else, errors,
                                                                                           empty data). Repeat until it says 100%.

                                                                                      That only means those lines ran. It does not mean the app is right.
                  how to achieve 100% test coverage ?
                                                                             You usually should not chase 100% of a Next.js app. Skip generated files and config,
                                                                             and cover your real logic well. If a class or CI job demands 100%, exclude the junk in
                                                                              the coverage config and test the rest properly — don’t add empty tests just to paint
                                                                                                                     lines green.
                                                                                         Mock the call, but don't stop at toHaveBeenCalledTimes(1)
  how important is it to test network calls in tests involving signout? Is
                toHaveBeenCalledTimes(1) enough?                       Assert the arguments and the resulting state (token cleared, redirect fired), including
                                                                                                         on a rejected call
                                                                       Diffblue Cover is the main one built for this: it autonomously generates JUnit tests for
Is there any AI Testing Framework that can test backend Java Programs?
                                                                                 Java backends, with Qodo Gen and Parasoft Jtest as alternatives.
Can we just say JEST works only on server side component and not on          No — Jest is the usual tool for client components; server components are the ones
                            client side ?                                                              that are awkward to test in Jest.
                                                                                RTL is enough: mock session/auth and next/navigation, then assert those.
To assert resulting state like session state or redirect fired do we need
                Playwright or is RTL suited for that also?
                                                                                Use Playwright only if you need a real browser cookie and a real page change.
                   can Jest do test coverage metrics                               Yes — Jest has coverage built in and can be done using jest—coverage
                                                                                  Diffblue Cover expects Maven or Gradle so it can compile and run JUnit.
  Are these tools also able to generate and test cases for legacy Java
           projects which are not maven or gradle projects?                    Copilot/Cursor can still write tests for Ant or raw javac projects, but you have to
                                                                                                   compile and run those tests yourself.
                                                                                 It means RTL does not open your real app — it only mounts one piece, e.g.
                                                                                           render(<LogoutButton />), on a fake page in memory.
what doyou mean by building fake Component on screen? any example
                               please
                                                                            You click that button in the test and check router.push('/login'); nothing is running on
                                                                                                                   localhost.

                                                                                Arrange is just “set up,” not a library. Jest runs the test; it does not draw React.
  Arrange should also be a part of Component Testing Library right?
            Because jest cannot render the component?                          Testing Library’s render(<YourComponent />) is that arrange step — it puts the
                                                                                                       component on the fake screen.

                                                                            Yes for the component part: putting it on screen (render) is React Testing Library, not
  Based on the professor's question: Arrange will fall under jest or
                                                                                                                     Jest.
 component testing(React Testing library), Arrange should fall under
 React Testing Library because it includes component building part
                                                                             The rest of Arrange can still be Jest — jest.mock, fake data, spies — before you call
                     which jest cannot handle?
                                                                                                                     render.
                                                                                            fireEvent fires one raw DOM event (like a single click).

          what is the difference b/w fireEvent and userEvent
                                                                            userEvent behaves more like a real person (pointer down/up, typing, tab) — use that in
                                                                                                                   tests.
                                                                                Hit the real model in a slow/nightly (or eval) test and check shape, not one exact
 If we wanted to test the output of the actual LLM, then how can we do                    sentence: JSON fields, non-empty answer, no banned words.
                                  that?
                                                                                        Exact-string asserts flake because the model rewords every time

                                                                                Hit the real model in a slow/nightly (or eval) test and check shape, not one exact
                                                                                          sentence: JSON fields, non-empty answer, no banned words.

                                                                                        Exact-string asserts flake because the model rewords every time.

                                                                                but if exectution of function is depends upnon LLM in tool interface and if we are
                                                                                 mocking LLM, how this will help in testing in real case, LLM answer can not be
but if exectution of function is depends upnon LLM in tool interface and                                          predicatable still?
 if we are mocking LLM, how this will help in testing in real case, LLM
                  answer can not be predicatable still?                       ### If we mock the LLM, how does that help when the real answer is unpredictable?
                                                                             The mock tests **your** code: tool wiring, parsing, error paths — with a fake reply you
                                                                             control. It does not prove the live model is good; that still needs a separate eval on the
                                                                                                                     real API.
                                                                               Mocking the LLM tests your code (tool calls, parsing, errors) with a fake reply you
                                                                                                           control — not the live model.

                                                                                The real, unpredictable answers still need a separate eval against the actual API.

                                                                             It can spit out lots of tests in one go, but they are often shallow, mock the wrong thing,
 What would happen if I just tell AI “Create tests for me for this app”
                                                                                                                      or don’t run.
wont it create all tests in one go? Does it not do a good job when it does
                                   that?
                                                                                  Better: one screen or function at a time, run the tests, then fix what failed.
                                                                                  Yes — run the real model and assert on properties instead of exact strings:
 Is there any way to test the non-deterministic text directly instead of
                                                                             schema/JSON validity, required fields present, constraints satisfied, or may be an LLM-
                               mocking it?
                                                                                                                as-judge score
                                                                              A stronger, slower model often writes cleaner tests, but it still guesses APIs and can’t
 What if I use one of the better models? Something like Claude Opus 5                                    see a red suite until you run it.
 with High Effort? It would be expensive but maybe gove robust output
                                      

_… truncated (23166 chars total — see `exam_prep/sources/qa_text/exam_prep__extracted__Test_Coverage__CI_CD_Pipelines__Vercel_Deployment__Q-A-29-Aug-Session.txt`)_

---
