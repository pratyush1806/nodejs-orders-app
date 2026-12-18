pipeline {
	agent any

	tools {
		nodejs 'nodejs-v26'
	}

	environment {
		APP_NAME = "nodejs-orders-app"
		APP_OPEN_API_SPECS = "http://host.docker.internal:3000/api-docs/swagger.json"

		// Docker registry
		DOCKER_REGISTRY = "docker.io"
		DOCKER_REPO_NAME = "${env.DOCKER_REPO}"
		DOCKER_CREDENTIALS = "dockerhub-login"

		// GitOps repository
		GITOPS_REPO_URL = "https://github.com/pratyush1806/nodejs-orders-gitops.git"
		GITOPS_BRANCH = "main"
	}

	stages {
		stage('NPM Install') {
			steps {
				script {
					env.IMAGE_TAG = sh(
						script: "node -p \"require('./package.json').version\"",
						returnStdout: true
					).trim()

					env.GIT_COMMIT_SHORT = sh(
						script: 'git rev-parse --short HEAD',
						returnStdout: true
					).trim()

					env.IMAGE_NAME = "${DOCKER_REPO_NAME}:${IMAGE_TAG}"

					echo "Image Name: ${env.IMAGE_NAME}"
				}

				sh '''
					node --version
					npm --version
					git --version
					docker --version

					npm install
				'''
			}
		}

		stage('Lint') {
			steps {
				sh 'npm run lint'
			}
		}

		stage('Tests and Audit') {
			parallel {
				stage("SAST Sonar Scan") {
					steps {
						sh 'npn run sonar'
					}
				}

				stage('Unit Tests') {
					steps {
						sh 'npm run test:coverage'
					}
				}

				stage('Security Audit') {
					steps {
						sh 'npm audit --audit-level=high'
					}
				}
			}
		}

		stage('Docker Build') {
			steps {
				sh '''
					docker build \
					--label app=${APP_NAME} \
					--label "commit=${GIT_COMMIT_SHORT}" \
					--label "build=${BUILD_NUMBER}" \
					-t ${IMAGE_NAME} .
				'''
			}
		}

		stage('Docker Image Scan') {
			// prevent the scan from failing
			steps {
				sh '''
					mkdir -p .trivy/contrib

					curl -sSL \
						https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/html.tpl \
						-o .trivy/contrib/html.tpl

					trivy image \
					--exit-code 0 \
					--format template --template "@.trivy/contrib/html.tpl" -o trivy-report.html \
					--severity HIGH,CRITICAL \
					${IMAGE_NAME}
				'''
			}
			
			post {
				always {
					archiveArtifacts artifacts: 'trivy-report.html', allowEmptyArchive: true
				}
			}
		}

		stage('Docker Push') {
			when {
				branch 'main'
			}

			steps {
				withCredentials([
					usernamePassword(
						credentialsId: "${DOCKER_CREDENTIALS}",
						usernameVariable: 'DOCKER_USER',
						passwordVariable: 'DOCKER_PASSWORD'
					)
				]) {
					sh '''
						set +x

						echo "$DOCKER_PASSWORD" | docker login \
						${DOCKER_REGISTRY} \
						-u "$DOCKER_USER" \
						--password-stdin

						docker push ${IMAGE_NAME}

						docker logout ${DOCKER_REGISTRY} || true
					'''
				}
			}
		}

		stage('Trigger ArgoCD GitOps') {
			when {
				branch 'main'
			}

			steps {
				sh '''
					echo "Trigger ArgoCD GitOps"
				'''
			}
		}

		stage('DAST ZAP Scan') {
			steps {
				sh '''
					CONTAINER_NAME="zap-dast-scanner"

					# Create a persistent container if it doesn't exist
					if ! docker container inspect ${CONTAINER_NAME} >/dev/null 2>&1; then
						docker run -d \
							--name ${CONTAINER_NAME} \
							-v "${WORKSPACE}:/zap/wrk/:rw" \
							--entrypoint tail \
							ghcr.io/zaproxy/zaproxy:stable \
							-f /dev/null
					fi

					# Start container if stopped
					if [ "$(docker inspect -f '{{.State.Running}}' ${CONTAINER_NAME})" != "true" ]; then
						docker start ${CONTAINER_NAME}
					fi

					# Execute ZAP inside the existing container
					docker exec ${CONTAINER_NAME} \
						zap-api-scan.py \
						-t ${APP_OPEN_API_SPECS} \
						-f openapi \
						-r /zap/wrk/zap-report.html \
						-I

					# Stop container after scan
					docker stop ${CONTAINER_NAME}
				'''
			}

			post {
				always {
					archiveArtifacts artifacts: 'zap-report.html', allowEmptyArchive: true
				}
			}
		}
	}

	post {
		success {
			echo "SUCCESS: ${APP_NAME} pipeline completed."
			echo "Docker image: ${IMAGE_NAME}"
		}

		failure {
			script {
				def emailBody = readFile(file: "${env.JENKINS_HOME}/email-templates/failure.html")

				emailBody = emailBody
					.replace('{{APP_NAME}}', "${APP_NAME}")
					.replace('{{JOB_NAME}}', "${env.JOB_NAME}")
					.replace('{{BUILD_NUMBER}}', "${env.BUILD_NUMBER}")
					.replace('{{BRANCH_NAME}}', "${env.BRANCH_NAME}")
					.replace('{{BUILD_URL}}', "${env.BUILD_URL}")

				emailext (
					to: "${env.ADMIN_EMAIL}",
					subject: "🔴 BUILD FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
					body: emailBody,
					mimeType: 'text/html',
					attachLog: true
				)
			}
		}

		fixed {
			script {
				def emailBody = readFile(file: "${env.JENKINS_HOME}/email-templates/fixed.html")

				emailBody = emailBody
					.replace('{{APP_NAME}}', "${APP_NAME}")
					.replace('{{JOB_NAME}}', "${env.JOB_NAME}")
					.replace('{{BUILD_NUMBER}}', "${env.BUILD_NUMBER}")
					.replace('{{BRANCH_NAME}}', "${env.BRANCH_NAME}")
					.replace('{{BUILD_URL}}', "${env.BUILD_URL}")

				emailext (
					to: "${env.ADMIN_EMAIL}",
					subject: "🟢 BUILD FIXED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
					body: emailBody,
					mimeType: 'text/html'
				)
			}
		}

		cleanup {
			sh '''
				docker image rm ${IMAGE_NAME} || true				
			'''
		}
	}
}
