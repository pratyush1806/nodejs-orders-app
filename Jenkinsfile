pipeline {
	agent any

	stages {
		stage('Install') {
			steps {
				sh 'npm install'
			}
		}

		stage('Lint') {
			steps {
				sh 'npm run lint'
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