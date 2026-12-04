import sys


def run() -> int:
    if "--cli" in sys.argv[1:] or "-h" in sys.argv[1:] or "--help" in sys.argv[1:]:
        from .cli import main
        return main()
    from .gui import main
    return main()


if __name__ == "__main__":
    sys.exit(run())
