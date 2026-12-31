// 使用公开接口，不在仓库中保存账号或 Cookie。
var rule = {
    title: '哔哩哔哩',
    host: 'https://api.bilibili.com',
    headers: {'User-Agent':'PC_UA', Referer:'https://www.bilibili.com/'},
    class_name: '热门',
    class_url: '1',
    homeUrl: 'https://api.bilibili.com/x/web-interface/popular?pn=1&ps=20',
    url: 'https://api.bilibili.com/x/web-interface/popular?pn=fypage&ps=20',
    detailUrl: 'https://api.bilibili.com/x/web-interface/view?aid=fyid',
    searchable: 0,
    quickSearch: 0,
    filterable: 0,
    推荐: '*',
    一级: `js:
        const json = JSON.parse(request(input));
        setResult(json.data.list.map(v => ({title:v.title, img:v.pic, desc:v.owner.name, url:String(v.aid)})));
    `,
    二级: `js:
        const json = JSON.parse(request(input));
        const clean = text => String(text || '播放').replace(/[$#]/g,' ');
        const v = json.data;
        VOD = {vod_name:v.title, vod_pic:v.pic, vod_content:v.desc, vod_play_from:'B站',
            vod_play_url:v.pages.map(p => clean(p.part)+'$https://api.bilibili.com/x/player/playurl?avid='+v.aid+'&cid='+p.cid+'&qn=32&fnval=1').join('#')};
    `,
    play_parse: true,
    lazy: `js:
        const data = JSON.parse(request(input)).data;
        if (!data || !data.durl || !data.durl.length) throw new Error('No public stream available');
        input = {parse:0, jx:0, url:data.durl[0].url, header:{Referer:'https://www.bilibili.com/', 'User-Agent':PC_UA}};
    `
};
