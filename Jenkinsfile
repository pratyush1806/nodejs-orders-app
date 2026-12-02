pipeline {
	agent any

	tools {
        nodejs 'nodejs-v26'
    }

	stages {
		stage('Install') {
			steps {
				sh 'npm install'
			}
		}

		stage('Lint') {
			steps {
				catchError(buildResult: 'SUCCESS', stageResult: 'FAILURE') {
					sh 'npm run lint'
				}
			}
		}

		stage('Test') {
			steps {
				sh 'npm test'
			}
		}

		stage('Containerize') {
			steps {
				echo 'Containerize application'
			}
		}
	}
}