import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset (replace with real fire dataset)
data = pd.read_csv("fire_data.csv")

X = data[['temperature', 'humidity', 'wind_speed', 'wind_dir']]
y = data['fire']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

print("Training Accuracy:", model.score(X_test, y_test))

# Save model
joblib.dump(model, "models/random_forest.pkl")
