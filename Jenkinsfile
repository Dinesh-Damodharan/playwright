stage('Publish Reports') {
    steps {
        junit allowEmptyResults: true, testResults: 'test-results/results.xml'
        publishHTML(target: [
            reportDir: 'playwright-report',
            reportFiles: 'index.html',
            reportName: 'Playwright HTML Report',
            keepAll: true
        ])
    }
}
