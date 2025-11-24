import numpy as np
import math

# --- Cell States ---
FUEL = 1
BURNING = 2
BURNT = 3

def run_simulation(params: dict):
    """
    Runs a Cellular Automaton simulation for fire spread using environmental factors.
    """
    # --- Parameters ---
    rows = params.get("rows", 50)
    cols = params.get("cols", 50)
    steps = params.get("steps", 100)
    wind_speed = params.get("wind_speed", 10)
    wind_dir_deg = params.get("wind_dir", 180)
    humidity = params.get("humidity", 50)

    # --- Probabilities ---
    p_burn_base = 0.58
    humidity_factor = 1.0 - (humidity / 100.0)

    # --- Initialization ---
    grid = np.full((rows, cols), FUEL)
    simulation_history = []
    center_r, center_c = rows // 2, cols // 2
    grid[center_r-1:center_r+2, center_c-1:center_c+2] = BURNING
    simulation_history.append(grid.copy().tolist())

    # --- Simulation Loop ---
    for _ in range(steps):
        if BURNING not in grid:
            break

        new_grid = grid.copy()
        for r in range(rows):
            for c in range(cols):
                if grid[r, c] == BURNING:
                    new_grid[r, c] = BURNT
                elif grid[r, c] == FUEL:
                    for dr in [-1, 0, 1]:
                        for dc in [-1, 0, 1]:
                            if dr == 0 and dc == 0:
                                continue
                            nr, nc = r + dr, c + dc
                            if 0 <= nr < rows and 0 <= nc < cols and grid[nr, nc] == BURNING:
                                # --- Wind Effect ---
                                wind_dir_rad = math.radians(270 - wind_dir_deg)
                                wind_vector = (math.cos(wind_dir_rad), math.sin(wind_dir_rad))
                                spread_vector = (dr, dc)
                                norm = math.sqrt(spread_vector[0]**2 + spread_vector[1]**2)
                                spread_vector_norm = (spread_vector[0] / norm, spread_vector[1] / norm)
                                alignment = (spread_vector_norm[0] * wind_vector[0]) + (spread_vector_norm[1] * wind_vector[1])
                                wind_factor = math.exp(0.05 * wind_speed * alignment)
                                
                                final_p = p_burn_base * humidity_factor * wind_factor
                                
                                if np.random.rand() < final_p:
                                    new_grid[r, c] = BURNING
                                    break
                        else:
                            continue
                        break
        grid = new_grid
        simulation_history.append(grid.copy().tolist())
    return simulation_history

