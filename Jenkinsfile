pipeline {
    agent any

    stages {
        stage('Run Tests') {
            steps {
                // Run Playwright tests (uses your playwright.config.js reporters)
                sh 'npx playwright test'
            }
        }

        stage('Publish Reports') {
            steps {
                // Publish JUnit XML results
                junit allowEmptyResults: true, testResults: 'test-results/results.xml'

                // Publish Playwright HTML report
                publishHTML(target: [
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright HTML Report',
                    keepAll: true
                ])
            }
        }
    }

    post {
        always {
            // Optional: keep the report downloadable from Jenkins
            archiveArtifacts artifacts: 'playwright-report/**', fingerprint: true
        }
    }
}
