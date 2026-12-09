import { fileURLToPath } from "node:url";
import {
    type AwsEnvContext,
    createSynthTask,
    type ProjectContext,
    type SentryContext,
} from "@soliantconsulting/starter-lib";
import type { FeaturesContext } from "./features.js";
import type { JwtValidationContext } from "./jwt-validation.js";
import type { StagingDomainContext } from "./staging-domain.js";

export const synthTask = createSynthTask(
    fileURLToPath(new URL("../../skeleton", import.meta.url)),
    {
        ignoreList: (
            context: Partial<
                AwsEnvContext &
                    ProjectContext &
                    SentryContext &
                    FeaturesContext &
                    StagingDomainContext &
                    JwtValidationContext
            >,
        ) => {
            const list: string[] = [];

            if (!context.awsEnv) {
                list.push("packages/cdk");
                list.push("bitbucket-pipelines.yml.liquid");
            }

            if (!context.jwtValidation) {
                list.push("packages/cdk/src/jwt-validation-action.ts");
            }

            if (!context.stagingDomain) {
                list.push(".sld-dns-control.json.liquid");
            }

            if (!context.sentry) {
                list.push("packages/api/src/instrument.ts");
            }

            if (!context.features?.includes("postgres")) {
                list.push("docker-compose.yml");
                list.push("packages/api/src/mikro-orm.config.ts.liquid");
                list.push("packages/api/src/util/mikro-orm.ts");
                list.push("packages/api/test/setup");
            }

            if (!context.features?.includes("app-config")) {
                list.push("packages/app-config");
                list.push("packages/cdk/src/app-config.ts");
                list.push("dev-app-config.toml.dist");
            }

            if (!context.features?.includes("scale-to-zero")) {
                list.push("packages/scale-to-zero");
                list.push("packages/cdk/src/repo-root.ts");
                list.push("packages/cdk/src/scale-to-zero.ts");
                list.push("packages/cdk/src/wake-after-deploy.ts");
            }

            if (!context.features?.includes("oauth2")) {
                list.push("packages/api/src/util/auth.ts.liquid");
            }

            return list;
        },
    },
);
