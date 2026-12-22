export function getProjectDetailLabels(t: (key: string) => string) {
    return {
        architecture: t('architecture'),
        role: t('role'),
        technical: t('technical'),
        organization: t('organization'),
        source: t('source'),
        release: t('release'),
        live: t('live')
    }
}

export type ProjectDetailLabels = ReturnType<typeof getProjectDetailLabels>
