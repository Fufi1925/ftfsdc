import definePlugin from "@utils/types";

export default definePlugin({
    name: "NSFWGateBypass",
    description: "Bypasses Discord's age verification gate for NSFW channels",
    authors: [{ name: "Custom", id: 0n }],
    patches: [
        {
            find: ".nsfwAllowed=null",
            replacement: [
                {
                    match: /(?<=\.nsfwAllowed=)null!==.+?(?=[,;])/,
                    replace: "true",
                },
                {
                    match: /(?<=\.ageVerificationStatus=)null!==.+?(?=[,;])/,
                    replace: "3", // VERIFIED_ADULT
                }
            ],
        }
    ],
});