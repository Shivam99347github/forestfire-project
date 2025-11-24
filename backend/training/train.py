import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
import os

# --- Configuration ---
# Use relative paths to ensure the script works regardless of where it's run from.
# This assumes a standard project structure.
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
DATASET_PATH = os.path.join(ROOT_DIR, 'backend', 'training', 'datasets', 'fire_data.csv')
MODEL_DIR = os.path.join(ROOT_DIR, 'backend', 'models')
MODEL_PATH = os.path.join(MODEL_DIR, 'rf_model.joblib')

# --- Main Training Function ---
def train_model():
    """
    Loads data, trains a RandomForest model, and saves it.
    """
    print("--- Starting Model Training ---")

    if not os.path.exists(MODEL_DIR):
        os.makedirs(MODEL_DIR)
        print(f"Created directory: {MODEL_DIR}")

    try:
        data = pd.read_csv(DATASET_PATH)
        print(f"Dataset loaded successfully from {DATASET_PATH}")
    except FileNotFoundError:
        print(f"Error: Dataset not found at {DATASET_PATH}")
        return

    X = data[['temp', 'humidity', 'wind_speed', 'wind_dir']]
    y = data['label']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    print(f"Data split into training ({len(X_train)} samples) and testing ({len(X_test)} samples).")

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    print("Training RandomForestClassifier...")
    model.fit(X_train, y_train)
    print("Model training complete.")

    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy on Test Set: {accuracy:.4f}")

    joblib.dump(model, MODEL_PATH)
    print(f"Model successfully saved to: {MODEL_PATH}")
    print("--- Model Training Finished ---")

if __name__ == '__main__':
    train_model()
