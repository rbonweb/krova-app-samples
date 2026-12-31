FROM python:3.13-alpine
WORKDIR /app
RUN echo '<h1>Hello from Python sample on Krova</h1>' > index.html
EXPOSE 8080
CMD ["python","-m","http.server","8080"]
