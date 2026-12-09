
export function envValidation(): void {
    const requiredVars = [
        "DATABASE_URL",
        "JWT_SECRET",
        "JWT_EXPIRES_IN"
    ];

    const missingVars = requiredVars.filter(
        (variable) => !process.env[variable]
    );

    if (missingVars.length > 0) {
        throw new Error(
            `Missing environment variables: ${missingVars.join(", ")}`
        );
    }
}