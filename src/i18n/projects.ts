export function getProjectDetailLabels(t: (key: string) => string) {
    return {
        architecture: t('architecture'),
        role: t('role'),
        technical: t('technical'),
        organization: t('organization'),
        source: t('source'),
        release: t('release'),
        live: t('live'),
        fullDetails: t('fullDetails')
    }
}

export type ProjectDetailLabels = ReturnType<typeof getProjectDetailLabels>
