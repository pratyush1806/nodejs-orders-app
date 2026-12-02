pipeline {
	agent any

	stages {
		stage('Install') {
			echo 'Running npm install'
		}

		stage('Lint') {
			echo 'Running npm lint'
		}

		stage('Test') {
			echo 'Running npm test'
		}

		stage('Containerize') {
			echo 'Containerize application'
		}
	}
}