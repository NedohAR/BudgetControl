interface ScrollableContainerProps {
  children: React.ReactNode
}

const ScrollableContainer = ({ children }: ScrollableContainerProps) => {
  return (
    <>
      <style>{`
        .scrollable-container::-webkit-scrollbar {
          width: 8px;
        }
        .scrollable-container::-webkit-scrollbar-track {
          background: rgba(39, 39, 42, 0.5);
          border-radius: 4px;
        }
        .scrollable-container::-webkit-scrollbar-thumb {
          background: rgba(63, 63, 70, 1);
          border-radius: 4px;
        }
        .scrollable-container::-webkit-scrollbar-thumb:hover {
          background: rgba(82, 82, 91, 1);
        }
      `}</style>
      <div
        className="flex-1 overflow-y-auto scrollable-container"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(63, 63, 70, 1) rgba(39, 39, 42, 0.5)',
        }}
      >
        {children}
      </div>
    </>
  )
}

export default ScrollableContainer
