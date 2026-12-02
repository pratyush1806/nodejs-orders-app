pipeline {
	agent any

	stages {
		stage('Install') {
			steps {
				echo 'Running npm install'
			}
		}

		stage('Lint') {
			steps {
				echo 'Running npm lint'
			}
		}

		stage('Test') {
			steps {
				echo 'Running npm test'
			}
		}

		stage('Containerize') {
			steps {
				echo 'Containerize application'
			}
		}
	}
}