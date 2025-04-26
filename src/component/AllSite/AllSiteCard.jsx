export function AllSiteCard({ item = {} }) {
  return (
    <div>
      <div>order</div>
      <div>
        <a href="" title=""></a>
        <div className="hidden md:block">
          <h2>{item.title}</h2>
        </div>
        <div className="block md:hidden">
          <h2>{item.title}</h2>
        </div>
        <div className="hidden md:block">
          <p>{item.content}</p>
        </div>
        <div>
          <div>
            <div>
              <img src={item.imageUrl} alt="图片" />
              <span>{item.site}</span>
            </div>
            <div>
              <span>热度</span>
            </div>
          </div>
        </div>
        <a href={item.link}>
          <div>
            <div className="hidden md:block">
              <img src={item.imageUrl} alt="图片" />
            </div>
            <div className="block md:hidden">
              <img src={item.imageUrl} alt="图片" />
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
