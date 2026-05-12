# topic-claude-test
# Topic database web based application.

# Prompt:
# Create a web app that accepts topics and stores them in a database.  The Topics of interest have fields of Title, Description, Date Created, Date Updated, Links to other Topics.  
# The web front end is to have the CRUD operations with the corresponding REST web API services to support each of the CRUD operations.  Have logging for the front end and the back end and save to MongoDB.  Also, create a service that runs every day to purge log files from both the front end and the back that are 7 days old.  The authentication protocol should use JWT.  The backend service should be in NodeJS (Express) and the front end should be in React.