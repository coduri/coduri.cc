// projects_manager.js

// Array of project objects
const projects = [
    {
        title: 'VisualCrypto',
        description: 'VisualCrypto is an open-source toolkit for Visual Secret Sharing (VSS), a cryptographic method that splits an image into noise-like shares, which reveal the original only when combined.',
        url_report: 'https://coduri.github.io/VisualCrypto/',
        url_code: 'https://github.com/coduri/VisualCrypto',
        tags: ['Python', 'cryptography']
    },
    {
        title: 'GNSS Signals Analysis and Spoofing Experiments',
        description: 'Investigated GNSS signal behavior by analyzing two datasets, identifying interference patterns, and assessing vulnerabilities such as spoofed positions and signal delay attacks.',
        url_report: 'files/master/GNSS_Spoofing.pdf',
        url_code: null,
        tags: ['MATLAB', 'wireless-security']
    },
    {
        title: 'FreeRTOS Lottery Scheduler Implementation',
        description: 'Explored the complexities of embedded systems by developing a custom FreeRTOS Lottery Scheduler for Arm Cortex-M3 on QEMU, enhancing scheduling capabilities beyond default implementations.',
        url_report: 'files/master/FreeRTOS_Lottery_Scheduling.pdf',
        url_code: 'https://github.com/coduri/FreeRTOS-Lottery-Scheduling',
        tags: ['C', 'embedded-system']
    },
    {
        title: 'DDoS Attacks Detection with Machine Learning',
        description: 'Analyzed a dataset of benign and malicious packets, applying both supervised and unsupervised learning techniques, along with cluster explainability analysis, to detect DDoS attacks.',
        url_report: 'files/master/DDoS_Attacks_Detection_and_Characterization.pdf',
        url_code: 'https://github.com/coduri/ML_DDoS_Detection',
        tags: ['Python', 'machine-learning']
    }
];

window.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.getElementById('project-cards');

    projectCards.innerHTML = projects.map(project => `
        <article class="project-card">
            <ul class="project-tags" aria-label="Project tags">
                ${project.tags.map(tag => `<li>${tag}</li>`).join('')}
            </ul>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="entry-actions">
                ${project.url_report ? `<a class="entry-link" href="${project.url_report}" target="_blank" rel="noopener noreferrer">
                    <svg aria-hidden="true"><use href="files/img/icons.svg#file-lines"></use></svg> Report
                </a>` : ''}
                ${project.url_code ? `<a class="entry-link" href="${project.url_code}" target="_blank" rel="noopener noreferrer">
                    <svg aria-hidden="true"><use href="files/img/icons.svg#github"></use></svg> GitHub
                </a>` : ''}
            </div>
        </article>`
    ).join('');
});
