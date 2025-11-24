import numpy as np

def simulate_fire(grid, steps=5):
    """
    grid: 2D numpy array
      0 = empty, 1 = tree, 2 = burning tree
    """
    rows, cols = grid.shape
    for _ in range(steps):
        new_grid = grid.copy()
        for i in range(rows):
            for j in range(cols):
                if grid[i, j] == 2:  # burning
                    new_grid[i, j] = 0
                    # Spread fire
                    for di, dj in [(-1,0),(1,0),(0,-1),(0,1)]:
                        ni, nj = i+di, j+dj
                        if 0 <= ni < rows and 0 <= nj < cols and grid[ni, nj] == 1:
                            new_grid[ni, nj] = 2
        grid = new_grid
    return grid.tolist()
